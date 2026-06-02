import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { vehiclesApi } from '../../api/vehicles';
import { Vehicle } from '../../types/vehicle';
import { VehiclesTable } from '../../components/Tables/VehiclesTable';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';

function cleanFilters(filters: Record<string, string>) {
  return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== ''));
}

export function VehiclesPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { success, error, info } = useToast();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ plate: '', vehicleType: '', status: '', owner: '' });

  const isAdmin = useMemo(() => user?.role === 'ADMIN', [user]);

  const loadVehicles = async () => {
    setLoading(true);
    try {
      const response = await vehiclesApi.list(cleanFilters(filters));
      setVehicles(response);
    } catch {
      error('Nao foi possivel carregar veiculos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadVehicles();
  }, []);

  const handleFilterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void loadVehicles();
    info('Filtro aplicado com sucesso.');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Deseja realmente excluir este veiculo?')) {
      return;
    }

    try {
      await vehiclesApi.remove(id);
      success('Veiculo deletado com sucesso.');
      await loadVehicles();
    } catch {
      error('Falha ao deletar veiculo.');
    }
  };

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Veículos</h2>
          <p className="mt-0.5 text-sm text-slate-500">
            {isAdmin ? 'Cadastro e gerenciamento completo da frota.' : 'Visualize os dados dos seus veículos.'}
          </p>
        </div>
        {isAdmin && (
          <button
            type="button"
            onClick={() => navigate('/vehicles/new')}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-600 active:scale-95"
          >
            <Plus size={16} />
            Novo veículo
          </button>
        )}
      </div>

      {/* Filters */}
      <form
        onSubmit={handleFilterSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          <input
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            placeholder="Placa"
            value={filters.plate}
            onChange={(e) => setFilters((prev) => ({ ...prev, plate: e.target.value }))}
          />
          <select
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            value={filters.vehicleType}
            onChange={(e) => setFilters((prev) => ({ ...prev, vehicleType: e.target.value }))}
          >
            <option value="">Tipo</option>
            <option value="CARRO">Carro</option>
            <option value="MOTO">Moto</option>
            <option value="CAMINHAO">Caminhão</option>
            <option value="VAN">Van</option>
            <option value="ONIBUS">Ônibus</option>
            <option value="OUTRO">Outro</option>
          </select>
          <select
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            value={filters.status}
            onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
          >
            <option value="">Status</option>
            <option value="ATIVO">Ativo</option>
            <option value="INATIVO">Inativo</option>
            <option value="BLOQUEADO">Bloqueado</option>
          </select>
          <input
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            placeholder="Proprietário"
            value={filters.owner}
            onChange={(e) => setFilters((prev) => ({ ...prev, owner: e.target.value }))}
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition hover:bg-indigo-600"
          >
            <Search size={15} />
            Filtrar
          </button>
        </div>
      </form>

      {loading ? (
        <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />
      ) : (
        <VehiclesTable
          vehicles={vehicles}
          canEdit={isAdmin}
          onEdit={(vehicle) => navigate(`/vehicles/${vehicle.id}/edit`)}
          onDelete={(id) => void handleDelete(id)}
        />
      )}
    </div>
  );
}
