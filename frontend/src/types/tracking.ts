export interface TrackingLocationInput {
  trackerCode: string;
  latitude: number;
  longitude: number;
  speed?: number;
  direction?: number;
  ignition: boolean;
  battery?: number;
  gpsSignal: boolean;
}

export interface VehicleLocation {
  id: number;
  vehicleId: number;
  latitude: number;
  longitude: number;
  speed: number | null;
  direction: number | null;
  ignition: boolean;
  battery: number | null;
  gpsSignal: boolean;
  locatedAt: string;
  createdAt: string;
}

export interface VehicleLocationUpdateEvent {
  vehicleId: number;
  plate: string;
  description: string;
  vehicleType: string;
  latitude: number;
  longitude: number;
  speed: number;
  ignition: boolean;
  battery: number | null;
  gpsSignal: boolean;
  locatedAt: string;
}
