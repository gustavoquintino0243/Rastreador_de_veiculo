export interface AdminDashboardMetrics {
  totalUsers: number;
  totalVehicles: number;
  activeVehicles: number;
  inactiveVehicles: number;
  onlineVehicles: number;
  offlineVehicles: number;
}

export interface ClientDashboardMetrics {
  myVehicles: number;
  activeVehicles: number;
  onlineVehicles: number;
  offlineVehicles: number;
}
