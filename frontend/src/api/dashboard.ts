import { http } from './http';
import { AdminDashboardMetrics, ClientDashboardMetrics } from '../types/dashboard';

export const dashboardApi = {
  getMetrics: async (): Promise<AdminDashboardMetrics | ClientDashboardMetrics> => {
    const { data } = await http.get('/dashboard');
    return data;
  },
};
