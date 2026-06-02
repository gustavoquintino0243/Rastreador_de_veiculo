import { config } from 'dotenv';
import mysql from 'mysql2/promise';

config();

interface RoutePoint {
  latitude: number;
  longitude: number;
}

const ARAPONGAS_CENTER = {
  latitude: -23.4192,
  longitude: -51.4243,
};
const MAX_ALLOWED_DISTANCE_FROM_ARAPONGAS_KM = 20;
const EARTH_RADIUS_KM = 6371;

// Rota em loop na regiao central de Arapongas para simular deslocamento em vias urbanas.
const ARAPONGAS_ROUTE: RoutePoint[] = [
  { latitude: -23.4192, longitude: -51.4243 },
  { latitude: -23.4186, longitude: -51.4228 },
  { latitude: -23.4178, longitude: -51.4213 },
  { latitude: -23.4169, longitude: -51.4199 },
  { latitude: -23.4156, longitude: -51.4189 },
  { latitude: -23.4141, longitude: -51.4183 },
  { latitude: -23.4128, longitude: -51.4190 },
  { latitude: -23.4118, longitude: -51.4202 },
  { latitude: -23.4112, longitude: -51.4218 },
  { latitude: -23.4111, longitude: -51.4238 },
  { latitude: -23.4118, longitude: -51.4256 },
  { latitude: -23.4130, longitude: -51.4271 },
  { latitude: -23.4146, longitude: -51.4282 },
  { latitude: -23.4163, longitude: -51.4288 },
  { latitude: -23.4180, longitude: -51.4287 },
  { latitude: -23.4195, longitude: -51.4279 },
  { latitude: -23.4204, longitude: -51.4265 },
  { latitude: -23.4208, longitude: -51.4249 },
];

interface VehicleRow extends mysql.RowDataPacket {
  id: number;
  trackerCode: string;
  lastLatitude: number | null;
  lastLongitude: number | null;
  lastSpeed: number | null;
  lastIgnition: number | null;
  lastBattery: number | null;
}

interface SimulatedVehicleState {
  id: number;
  trackerCode: string;
  latitude: number;
  longitude: number;
  speed: number;
  direction: number;
  ignition: boolean;
  battery: number;
  gpsSignal: boolean;
  routeIndex: number;
}

function toNumber(value: unknown): number | null {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function normalizeDirection(direction: number): number {
  return ((direction % 360) + 360) % 360;
}

function toRadians(value: number): number {
  return (value * Math.PI) / 180;
}

function toDegrees(value: number): number {
  return (value * 180) / Math.PI;
}

function distanceBetweenKm(
  latitudeA: number,
  longitudeA: number,
  latitudeB: number,
  longitudeB: number,
): number {
  const lat1 = toRadians(latitudeA);
  const lon1 = toRadians(longitudeA);
  const lat2 = toRadians(latitudeB);
  const lon2 = toRadians(longitudeB);
  const dLat = lat2 - lat1;
  const dLon = lon2 - lon1;

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_KM * c;
}

function distanceFromArapongasKm(latitude: number, longitude: number): number {
  return distanceBetweenKm(
    latitude,
    longitude,
    ARAPONGAS_CENTER.latitude,
    ARAPONGAS_CENTER.longitude,
  );
}

function bearingBetweenPoints(from: RoutePoint, to: RoutePoint): number {
  const lat1 = toRadians(from.latitude);
  const lon1 = toRadians(from.longitude);
  const lat2 = toRadians(to.latitude);
  const lon2 = toRadians(to.longitude);
  const y = Math.sin(lon2 - lon1) * Math.cos(lat2);
  const x =
    Math.cos(lat1) * Math.sin(lat2) -
    Math.sin(lat1) * Math.cos(lat2) * Math.cos(lon2 - lon1);
  const angle = toDegrees(Math.atan2(y, x));
  return normalizeDirection(angle);
}

function findClosestRouteIndex(latitude: number, longitude: number): number {
  let closestIndex = 0;
  let closestDistance = Number.POSITIVE_INFINITY;

  ARAPONGAS_ROUTE.forEach((point, index) => {
    const distance = distanceBetweenKm(
      latitude,
      longitude,
      point.latitude,
      point.longitude,
    );

    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  });

  return closestIndex;
}

function createInitialState(row: VehicleRow): SimulatedVehicleState {
  const rawLatitude = toNumber(row.lastLatitude);
  const rawLongitude = toNumber(row.lastLongitude);
  const hasValidStoredPosition = rawLatitude !== null && rawLongitude !== null;
  const isStoredPositionNearArapongas =
    hasValidStoredPosition &&
    distanceFromArapongasKm(rawLatitude, rawLongitude) <= MAX_ALLOWED_DISTANCE_FROM_ARAPONGAS_KM;

  const routeIndex =
    isStoredPositionNearArapongas && rawLatitude !== null && rawLongitude !== null
      ? findClosestRouteIndex(rawLatitude, rawLongitude)
      : row.id % ARAPONGAS_ROUTE.length;
  const routePoint = ARAPONGAS_ROUTE[routeIndex];
  const speed = clamp(toNumber(row.lastSpeed) ?? randomBetween(30, 45), 18, 80);
  const battery = clamp(toNumber(row.lastBattery) ?? randomBetween(65, 95), 5, 100);

  return {
    id: row.id,
    trackerCode: row.trackerCode,
    latitude: routePoint.latitude,
    longitude: routePoint.longitude,
    speed,
    direction: randomBetween(0, 359),
    ignition: true,
    battery,
    gpsSignal: true,
    routeIndex,
  };
}

function advanceVehicleState(vehicle: SimulatedVehicleState, intervalMs: number): void {
  const currentDistanceFromArapongas = distanceFromArapongasKm(vehicle.latitude, vehicle.longitude);
  if (currentDistanceFromArapongas > MAX_ALLOWED_DISTANCE_FROM_ARAPONGAS_KM) {
    vehicle.routeIndex = vehicle.id % ARAPONGAS_ROUTE.length;
    vehicle.latitude = ARAPONGAS_ROUTE[vehicle.routeIndex].latitude;
    vehicle.longitude = ARAPONGAS_ROUTE[vehicle.routeIndex].longitude;
  }

  const currentPoint = ARAPONGAS_ROUTE[vehicle.routeIndex];
  const nextIndex = (vehicle.routeIndex + 1) % ARAPONGAS_ROUTE.length;
  const nextPoint = ARAPONGAS_ROUTE[nextIndex];
  const segmentDistanceKm = distanceBetweenKm(
    currentPoint.latitude,
    currentPoint.longitude,
    nextPoint.latitude,
    nextPoint.longitude,
  );
  const computedSpeed = (segmentDistanceKm * 3_600_000) / intervalMs;

  vehicle.routeIndex = nextIndex;
  vehicle.latitude = nextPoint.latitude;
  vehicle.longitude = nextPoint.longitude;
  vehicle.direction = bearingBetweenPoints(currentPoint, nextPoint);
  vehicle.speed = clamp(computedSpeed, 18, 90);
  vehicle.ignition = true;
  vehicle.gpsSignal = true;
  vehicle.battery = clamp(vehicle.battery - randomBetween(0.06, 0.2), 5, 100);

  // Evita bateria "morta" apos longas simulacoes.
  if (vehicle.battery <= 6) {
    vehicle.battery = randomBetween(80, 95);
  }
}

async function sendLocation(apiBaseUrl: string, vehicle: SimulatedVehicleState): Promise<void> {
  const payload = {
    trackerCode: vehicle.trackerCode,
    latitude: Number(vehicle.latitude.toFixed(6)),
    longitude: Number(vehicle.longitude.toFixed(6)),
    speed: Math.round(vehicle.speed),
    direction: Math.round(vehicle.direction),
    ignition: vehicle.ignition,
    battery: Number(vehicle.battery.toFixed(1)),
    gpsSignal: vehicle.gpsSignal,
  };

  const response = await fetch(`${apiBaseUrl}/tracking/location`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`HTTP ${response.status} - ${details}`);
  }
}

async function bootstrap(): Promise<void> {
  const apiBaseUrl = (process.env.TRACKING_API_URL ?? `http://localhost:${process.env.PORT ?? 3000}`).replace(/\/$/, '');
  const intervalMs = Math.max(Number(process.env.TRACKING_SIM_INTERVAL_MS ?? 2000), 1000);

  const connection = await mysql.createConnection({
    host: process.env.DATABASE_HOST ?? 'localhost',
    port: Number(process.env.DATABASE_PORT ?? 3306),
    user: process.env.DATABASE_USER ?? 'root',
    password: process.env.DATABASE_PASSWORD ?? 'root',
    database: process.env.DATABASE_NAME ?? 'vehicle_tracking',
  });

  let rows: VehicleRow[] = [];
  try {
    const [result] = await connection.execute<VehicleRow[]>(
      `SELECT
         id,
         tracker_code AS trackerCode,
         last_latitude AS lastLatitude,
         last_longitude AS lastLongitude,
         last_speed AS lastSpeed,
         last_ignition AS lastIgnition,
         last_battery AS lastBattery
       FROM vehicles
       WHERE tracker_code IS NOT NULL
         AND tracker_code <> ''
         AND status = 'ATIVO'
       ORDER BY id ASC`,
    );
    rows = result;
  } finally {
    await connection.end();
  }

  if (rows.length === 0) {
    console.error('Nenhum veículo ativo com tracker_code encontrado para simular.');
    process.exit(1);
  }

  const vehicles = rows.map(createInitialState);

  console.log(`Simulador iniciado para ${vehicles.length} veículo(s).`);
  console.log(`API alvo: ${apiBaseUrl}`);
  console.log(`Intervalo: ${intervalMs}ms`);
  console.log('Região base: Arapongas/PR');

  let isRunning = true;
  let isTicking = false;
  let isShuttingDown = false;

  const tick = async () => {
    if (!isRunning || isTicking) {
      return;
    }

    isTicking = true;
    try {
      vehicles.forEach((vehicle) => advanceVehicleState(vehicle, intervalMs));
      const results = await Promise.allSettled(vehicles.map((vehicle) => sendLocation(apiBaseUrl, vehicle)));

      const success = results.filter((result) => result.status === 'fulfilled').length;
      const failed = results.filter((result) => result.status === 'rejected');

      console.log(`[${new Date().toLocaleTimeString('pt-BR')}] Atualizações enviadas: ${success}/${vehicles.length}`);

      if (failed.length > 0) {
        failed.forEach((result) => {
          if (result.status === 'rejected') {
            console.error('Falha ao enviar localização:', result.reason);
          }
        });
      }
    } finally {
      isTicking = false;
    }
  };

  await tick();
  const timer = setInterval(() => {
    void tick();
  }, intervalMs);

  const shutdown = (signal: NodeJS.Signals) => {
    if (!isRunning || isShuttingDown) {
      return;
    }

    isShuttingDown = true;
    isRunning = false;
    clearInterval(timer);

    void (async () => {
      vehicles.forEach((vehicle) => {
        vehicle.speed = 0;
        vehicle.ignition = false;
        vehicle.gpsSignal = false;
      });

      const results = await Promise.allSettled(
        vehicles.map((vehicle) => sendLocation(apiBaseUrl, vehicle)),
      );
      const success = results.filter((result) => result.status === 'fulfilled').length;
      console.log(
        `Simulador finalizado (${signal}). Veiculos sinalizados offline: ${success}/${vehicles.length}`,
      );
      process.exit(0);
    })().catch((error) => {
      console.error('Falha ao sinalizar offline no encerramento:', error);
      process.exit(1);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

bootstrap().catch((error) => {
  console.error('Erro no simulador de rastreamento em tempo real:', error);
  process.exit(1);
});
