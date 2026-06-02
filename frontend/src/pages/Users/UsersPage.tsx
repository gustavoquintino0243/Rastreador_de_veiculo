import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search } from 'lucide-react';
import { usersApi } from '../../api/users';
import { User } from '../../types/user';
import { UsersTable } from '../../components/Tables/UsersTable';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';

function cleanFilters(filters: Record<string, string>) {
  return Object.fromEntries(Object.entries(filters).filter(([, value]) => value !== ''));
}

export function UsersPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { success, error, info } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({ name: '', email: '', cpf: '', status: '' });

  const isAdmin = useMemo(() => user?.role === 'ADMIN', [user]);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const response = await usersApi.list(cleanFilters(filters));
      setUsers(response);
    } catch {
      error('Nao foi possivel carregar usuarios.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      void loadUsers();
    }
  }, [isAdmin]);

  const handleFilterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void loadUsers();
    info('Filtro aplicado com sucesso.');
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Deseja realmente excluir este usuario?')) {
      return;
    }

    try {
      await usersApi.remove(id);
      success('Usuario deletado com sucesso.');
      await loadUsers();
    } catch {
      error('Falha ao deletar usuario.');
    }
  };

  if (!isAdmin) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-700">
        Esta area e exclusiva para administradores.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Usuários</h2>
          <p className="mt-0.5 text-sm text-slate-500">Listagem e gestão de usuários cadastrados.</p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/users/new')}
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-600 active:scale-95"
        >
          <Plus size={16} />
          Novo usuário
        </button>
      </div>

      {/* Filters */}
      <form
        onSubmit={handleFilterSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
          <input
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            placeholder="Nome"
            value={filters.name}
            onChange={(e) => setFilters((prev) => ({ ...prev, name: e.target.value }))}
          />
          <input
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            placeholder="Email"
            value={filters.email}
            onChange={(e) => setFilters((prev) => ({ ...prev, email: e.target.value }))}
          />
          <input
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            placeholder="CPF"
            value={filters.cpf}
            onChange={(e) => setFilters((prev) => ({ ...prev, cpf: e.target.value }))}
          />
          <select
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100"
            value={filters.status}
            onChange={(e) => setFilters((prev) => ({ ...prev, status: e.target.value }))}
          >
            <option value="">Status</option>
            <option value="ATIVO">Ativo</option>
            <option value="INATIVO">Inativo</option>
          </select>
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
        <UsersTable
          users={users}
          onEdit={(selectedUser) => navigate(`/users/${selectedUser.id}/edit`)}
          onDelete={(id) => void handleDelete(id)}
        />
      )}
    </div>
  );
}

