import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AppLayout } from '../components/Layout/AppLayout';
import { useAuth } from '../hooks/useAuth';
import { AccountPage } from '../pages/Account/AccountPage';
import { DashboardPage } from '../pages/Dashboard/DashboardPage';
import { LoginPage } from '../pages/Login/LoginPage';
import { TrackingMapPage } from '../pages/TrackingMap/TrackingMapPage';
import { UserFormPage } from '../pages/Users/UserFormPage';
import { UsersPage } from '../pages/Users/UsersPage';
import { VehicleFormPage } from '../pages/Vehicles/VehicleFormPage';
import { VehiclesPage } from '../pages/Vehicles/VehiclesPage';

function ProtectedLayout() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="p-6">Carregando...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}

function AdminRoute() {
  const { user } = useAuth();

  if (user?.role !== 'ADMIN') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/vehicles" element={<VehiclesPage />} />
        <Route path="/map" element={<TrackingMapPage />} />
        <Route path="/account" element={<AccountPage />} />

        <Route element={<AdminRoute />}>
          <Route path="/users" element={<UsersPage />} />
          <Route path="/users/new" element={<UserFormPage />} />
          <Route path="/users/:id/edit" element={<UserFormPage />} />
          <Route path="/vehicles/new" element={<VehicleFormPage />} />
          <Route path="/vehicles/:id/edit" element={<VehicleFormPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
