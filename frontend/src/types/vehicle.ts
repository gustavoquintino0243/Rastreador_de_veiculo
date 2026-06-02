import { User } from './user';

export type VehicleType = 'CARRO' | 'MOTO' | 'CAMINHAO' | 'VAN' | 'ONIBUS' | 'OUTRO';
export type VehicleStatus = 'ATIVO' | 'INATIVO' | 'BLOQUEADO';

export interface Vehicle {
  id: number;
  userId: number;
  description: string;
  plate: string;
  vehicleType: VehicleType;
  brand: string | null;
  model: string | null;
  year: number | null;
  color: string | null;
  documentNumber: string | null;
  trackerCode: string;
  status: VehicleStatus;
  lastLatitude: number | null;
  lastLongitude: number | null;
  lastSpeed: number | null;
  lastIgnition: boolean | null;
  lastBattery: number | null;
  lastGpsSignal: boolean | null;
  lastLocationAt: string | null;
  createdAt: string;
  updatedAt: string;
  user?: Pick<User, 'id' | 'name' | 'email'>;
}

export interface VehicleFilters {
  plate?: string;
  vehicleType?: VehicleType;
  status?: VehicleStatus;
  owner?: string;
}
