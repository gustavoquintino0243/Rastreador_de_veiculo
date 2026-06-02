import { http } from './http';
import { Vehicle, VehicleFilters, VehicleStatus, VehicleType } from '../types/vehicle';

export interface CreateVehiclePayload {
  userId: number;
  description: string;
  plate: string;
  vehicleType: VehicleType;
  brand?: string;
  model?: string;
  year?: number;
  color?: string;
  documentNumber?: string;
  trackerCode: string;
  status?: VehicleStatus;
}

export type UpdateVehiclePayload = Partial<CreateVehiclePayload>;

export const vehiclesApi = {
  list: async (filters?: VehicleFilters): Promise<Vehicle[]> => {
    const { data } = await http.get<Vehicle[]>('/vehicles', { params: filters });
    return data;
  },
  getById: async (id: number): Promise<Vehicle> => {
    const { data } = await http.get<Vehicle>(`/vehicles/${id}`);
    return data;
  },
  create: async (payload: CreateVehiclePayload): Promise<Vehicle> => {
    const { data } = await http.post<Vehicle>('/vehicles', payload);
    return data;
  },
  update: async (id: number, payload: UpdateVehiclePayload): Promise<Vehicle> => {
    const { data } = await http.put<Vehicle>(`/vehicles/${id}`, payload);
    return data;
  },
  remove: async (id: number): Promise<void> => {
    await http.delete(`/vehicles/${id}`);
  },
};
