import { useMemo } from 'react';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import L from 'leaflet';
import { Vehicle } from '../../types/vehicle';

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

interface VehicleMapProps {
  vehicles: Vehicle[];
  selectedVehicleId?: number;
  onSelectVehicle?: (vehicle: Vehicle) => void;
  className?: string;
}

const ARAPONGAS_CENTER: [number, number] = [-23.4192, -51.4243];

function toNumber(value: number | string | null | undefined): number | null {
  if (value === null || value === undefined) {
    return null;
  }

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function VehicleMap({ vehicles, selectedVehicleId, onSelectVehicle, className }: VehicleMapProps) {
  const vehiclesWithPosition = useMemo(
    () =>
      vehicles.filter((vehicle) => {
        const lat = toNumber(vehicle.lastLatitude);
        const lng = toNumber(vehicle.lastLongitude);
        return lat !== null && lng !== null;
      }),
    [vehicles],
  );

  const center = useMemo<[number, number]>(() => {
    if (selectedVehicleId) {
      const selected = vehiclesWithPosition.find((vehicle) => vehicle.id === selectedVehicleId);
      if (selected?.lastLatitude != null && selected.lastLongitude != null) {
        return [Number(selected.lastLatitude), Number(selected.lastLongitude)];
      }
    }

    return ARAPONGAS_CENTER;
  }, [vehiclesWithPosition, selectedVehicleId]);

  return (
    <div className={className ?? 'h-[70vh] w-full overflow-hidden rounded-2xl border border-slate-200'}>
      <MapContainer center={center} zoom={12} scrollWheelZoom className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {vehiclesWithPosition.map((vehicle) => (
          <Marker
            key={vehicle.id}
            position={[Number(vehicle.lastLatitude), Number(vehicle.lastLongitude)]}
            icon={defaultIcon}
            eventHandlers={{
              click: () => {
                onSelectVehicle?.(vehicle);
              },
            }}
          >
            <Popup>
              <div className="space-y-1 text-sm">
                <p>
                  <strong>{vehicle.description}</strong>
                </p>
                <p>Placa: {vehicle.plate}</p>
                <p>Tipo: {vehicle.vehicleType}</p>
                <p>Velocidade: {vehicle.lastSpeed ?? 0} km/h</p>
                <p>Ignicao: {vehicle.lastIgnition ? 'Ligada' : 'Desligada'}</p>
                <p>Bateria: {vehicle.lastBattery ?? '--'}%</p>
                <p>GPS: {vehicle.lastGpsSignal ? 'OK' : 'Sem sinal'}</p>
                <p>Atualizacao: {vehicle.lastLocationAt ? new Date(vehicle.lastLocationAt).toLocaleString('pt-BR') : '--'}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
