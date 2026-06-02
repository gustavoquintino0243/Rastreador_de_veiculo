import { Pencil, Trash2 } from 'lucide-react';
import { Vehicle } from '../../types/vehicle';

interface VehiclesTableProps {
  vehicles: Vehicle[];
  canEdit: boolean;
  onEdit: (vehicle: Vehicle) => void;
  onDelete: (vehicleId: number) => void;
}

const statusBadge: Record<string, string> = {
  ATIVO: 'bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200',
  INATIVO: 'bg-rose-100 text-rose-700 ring-1 ring-rose-200',
  BLOQUEADO: 'bg-amber-100 text-amber-700 ring-1 ring-amber-200',
};

const typeBadge: Record<string, string> = {
  CARRO: 'bg-blue-100 text-blue-700',
  MOTO: 'bg-violet-100 text-violet-700',
  CAMINHAO: 'bg-slate-100 text-slate-600',
  VAN: 'bg-cyan-100 text-cyan-700',
  ONIBUS: 'bg-orange-100 text-orange-700',
  OUTRO: 'bg-slate-100 text-slate-500',
};

export function VehiclesTable({ vehicles, canEdit, onEdit, onDelete }: VehiclesTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Descrição</th>
              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Placa</th>
              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Tipo</th>
              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Proprietário</th>
              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Última localização</th>
              <th className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {vehicles.map((vehicle) => (
              <tr key={vehicle.id} className="transition-colors hover:bg-slate-50/70">
                <td className="px-5 py-3.5 font-medium text-slate-800">{vehicle.description}</td>
                <td className="px-5 py-3.5 font-mono text-sm text-slate-600">{vehicle.plate}</td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${typeBadge[vehicle.vehicleType] ?? 'bg-slate-100 text-slate-500'}`}>
                    {vehicle.vehicleType}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-slate-600">{vehicle.user?.name ?? '—'}</td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusBadge[vehicle.status] ?? 'bg-slate-100 text-slate-600'}`}>
                    {vehicle.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-xs text-slate-400">
                  {vehicle.lastLocationAt ? new Date(vehicle.lastLocationAt).toLocaleString('pt-BR') : '—'}
                </td>
                <td className="px-5 py-3.5">
                  {canEdit ? (
                    <div className="flex gap-2">
                      <button
                        className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-100"
                        onClick={() => onEdit(vehicle)}
                      >
                        <Pencil size={13} />
                        Editar
                      </button>
                      <button
                        className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100"
                        onClick={() => onDelete(vehicle.id)}
                      >
                        <Trash2 size={13} />
                        Excluir
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">Somente leitura</span>
                  )}
                </td>
              </tr>
            ))}
            {vehicles.length === 0 && (
              <tr>
                <td colSpan={7} className="px-5 py-10 text-center text-slate-400">
                  <div className="flex flex-col items-center gap-2">
                    <svg className="h-10 w-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2 2M13 16l2 2M13 16H7m6 0l1-4H8l-1 4" />
                    </svg>
                    <span className="text-sm">Nenhum veículo encontrado.</span>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
