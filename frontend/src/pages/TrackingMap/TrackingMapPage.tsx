import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { trackingApi } from '../../api/tracking';
import { VehicleMap } from '../../components/Map/VehicleMap';
import { useSocket } from '../../hooks/useSocket';
import { VehicleLocationUpdateEvent } from '../../types/tracking';
import { Vehicle } from '../../types/vehicle';

const ONLINE_TIMEOUT_MS = 12_000;
const BACKGROUND_SYNC_INTERVAL_MS = 5_000;

function isVehicleOnline(vehicle: Vehicle, nowMs: number): boolean {
  if (!vehicle.lastLocationAt) {
    return false;
  }

  const lastLocationMs = new Date(vehicle.lastLocationAt).getTime();
  if (!Number.isFinite(lastLocationMs)) {
    return false;
  }

  // Estado offline explícito enviado quando o simulador encerra.
  if (vehicle.lastIgnition === false && vehicle.lastGpsSignal === false) {
    return false;
  }

  // Enquanto houver atualizações recentes, consideramos online.
  return nowMs - lastLocationMs <= ONLINE_TIMEOUT_MS;
}

export function TrackingMapPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [search, setSearch] = useState('');
  const [selectedVehicleId, setSelectedVehicleId] = useState<number | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const backgroundSyncInFlight = useRef(false);

  const loadVehicles = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setLoading(true);
    }

    try {
      const response = await trackingApi.listVehicles();
      setVehicles(response);
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadVehicles(true);
  }, [loadVehicles]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (backgroundSyncInFlight.current) {
        return;
      }

      backgroundSyncInFlight.current = true;
      void loadVehicles(false).finally(() => {
        backgroundSyncInFlight.current = false;
      });
    }, BACKGROUND_SYNC_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [loadVehicles]);

  useEffect(() => {
    const timer = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleLocationUpdate = useCallback((payload: VehicleLocationUpdateEvent) => {
    setVehicles((prev) =>
      prev.map((vehicle) => {
        if (vehicle.id !== payload.vehicleId) {
          return vehicle;
        }

        return {
          ...vehicle,
          lastLatitude: payload.latitude,
          lastLongitude: payload.longitude,
          lastSpeed: payload.speed,
          lastIgnition: payload.ignition,
          lastBattery: payload.battery,
          lastGpsSignal: payload.gpsSignal,
          lastLocationAt: payload.locatedAt,
        };
      }),
    );
  }, []);

  useSocket({
    onVehicleLocationUpdate: handleLocationUpdate,
    enabled: true,
  });

  const filteredVehicles = useMemo(
    () => vehicles.filter((vehicle) => vehicle.plate.toLowerCase().includes(search.toLowerCase())),
    [vehicles, search],
  );
  const filteredVehiclesWithStatus = useMemo(
    () => filteredVehicles.map((vehicle) => ({ vehicle, online: isVehicleOnline(vehicle, nowMs) })),
    [filteredVehicles, nowMs],
  );

  const selectedVehicle = useMemo(
    () => vehicles.find((vehicle) => vehicle.id === selectedVehicleId),
    [vehicles, selectedVehicleId],
  );
  const selectedVehicleOnline = selectedVehicle ? isVehicleOnline(selectedVehicle, nowMs) : false;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Mapa em Tempo Real</h2>
          <p className="text-sm text-slate-600">Marcadores atualizados via WebSocket.</p>
        </div>

        <input
          className="w-full rounded-lg border border-slate-300 px-3 py-2 lg:w-64"
          placeholder="Buscar por placa"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[320px_1fr]">
        <aside className="rounded-2xl border border-slate-200 bg-white p-3 shadow-soft">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">Veiculos</h3>
          <div className="max-h-[calc(100vh-18rem)] space-y-2 overflow-auto pr-1">
            {filteredVehiclesWithStatus.map(({ vehicle, online }) => (
              <button
                key={vehicle.id}
                className={`w-full rounded-xl border p-3 text-left transition ${
                  selectedVehicleId === vehicle.id
                    ? 'border-primary bg-emerald-50'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
                onClick={() => setSelectedVehicleId(vehicle.id)}
              >
                <p className="font-semibold text-slate-800">{vehicle.plate}</p>
                <p className="text-sm text-slate-500">{vehicle.description}</p>
                <p className={`text-xs font-semibold ${online ? 'text-emerald-600' : 'text-rose-600'}`}>
                  Status: {online ? 'Online' : 'Offline'}
                </p>
                <p className="text-xs text-slate-500">
                  Atualizacao:{' '}
                  {vehicle.lastLocationAt
                    ? new Date(vehicle.lastLocationAt).toLocaleString('pt-BR')
                    : 'Sem dados'}
                </p>
              </button>
            ))}

            {filteredVehicles.length === 0 && (
              <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-500">Nenhum veiculo encontrado.</p>
            )}
          </div>
        </aside>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
          {loading ? (
            <div className="flex h-[calc(100vh-18rem)] items-center justify-center text-slate-500">Carregando mapa...</div>
          ) : (
            <VehicleMap
              vehicles={filteredVehicles}
              selectedVehicleId={selectedVehicleId}
              onSelectVehicle={(vehicle) => setSelectedVehicleId(vehicle.id)}
              className="h-[calc(100vh-18rem)] w-full"
            />
          )}
        </div>
      </div>

      {selectedVehicle && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Detalhes do Veiculo Selecionado</h4>
          <div className="mt-2 grid grid-cols-1 gap-2 text-sm text-slate-700 sm:grid-cols-2 lg:grid-cols-4">
            <p><strong>Descrição:</strong> {selectedVehicle.description}</p>
            <p><strong>Placa:</strong> {selectedVehicle.plate}</p>
            <p><strong>Tipo:</strong> {selectedVehicle.vehicleType}</p>
            <p>
              <strong>Status:</strong>{' '}
              <span className={selectedVehicleOnline ? 'text-emerald-600' : 'text-rose-600'}>
                {selectedVehicleOnline ? 'Online' : 'Offline'}
              </span>
            </p>
            <p><strong>Velocidade:</strong> {selectedVehicleOnline ? selectedVehicle.lastSpeed ?? 0 : 0} km/h</p>
            <p><strong>Ignição:</strong> {selectedVehicleOnline ? 'Ligada' : 'Desligada'}</p>
            <p><strong>Bateria:</strong> {selectedVehicle.lastBattery ?? '--'}%</p>
            <p><strong>GPS:</strong> {selectedVehicleOnline ? 'OK' : 'Sem sinal'}</p>
            <p><strong>Atualização:</strong> {selectedVehicle.lastLocationAt ? new Date(selectedVehicle.lastLocationAt).toLocaleString('pt-BR') : '--'}</p>
          </div>
        </div>
      )}
    </div>
  );
}
