import { http } from './http';
import { TrackingLocationInput, VehicleLocation } from '../types/tracking';
import { Vehicle } from '../types/vehicle';

export const trackingApi = {
  sendLocation: async (payload: TrackingLocationInput) => {
    const { data } = await http.post('/tracking/location', payload);
    return data;
  },
  listVehicles: async (): Promise<Vehicle[]> => {
    const { data } = await http.get<Vehicle[]>('/tracking/vehicles');
    return data;
  },
  getHistory: async (vehicleId: number, params?: { limit?: number; start?: string; end?: string }) => {
    const { data } = await http.get<VehicleLocation[]>(`/tracking/vehicles/${vehicleId}/history`, { params });
    return data;
  },
  getLastLocation: async (vehicleId: number): Promise<VehicleLocation | null> => {
    const { data } = await http.get<VehicleLocation | null>(`/tracking/vehicles/${vehicleId}/last-location`);
    return data;
  },
};
