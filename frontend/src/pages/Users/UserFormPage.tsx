import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CreateUserPayload, UpdateUserPayload, usersApi } from '../../api/users';
import { UserForm } from '../../components/Forms/UserForm';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { User } from '../../types/user';

export function UserFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const { success, error } = useToast();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const isAdmin = useMemo(() => user?.role === 'ADMIN', [user]);
  const isEdit = useMemo(() => Boolean(id), [id]);

  useEffect(() => {
    const loadUser = async () => {
      if (!id) {
        setSelectedUser(null);
        return;
      }

      setLoading(true);
      try {
        const response = await usersApi.getById(Number(id));
        setSelectedUser(response);
      } catch {
        error('Nao foi possivel carregar o usuario para edicao.');
        navigate('/users');
      } finally {
        setLoading(false);
      }
    };

    void loadUser();
  }, [id, navigate, error]);

  const handleSubmit = async (payload: CreateUserPayload | UpdateUserPayload) => {
    try {
      if (isEdit && id) {
        await usersApi.update(Number(id), payload);
        success('Usuario atualizado com sucesso.');
      } else {
        await usersApi.create(payload as CreateUserPayload);
        success('Usuario cadastrado com sucesso.');
      }
      navigate('/users');
    } catch {
      error(isEdit ? 'Falha ao atualizar usuario.' : 'Falha ao cadastrar usuario.');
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
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{isEdit ? 'Editar usuario' : 'Cadastrar usuario'}</h2>
          <p className="text-sm text-slate-600">
            {isEdit ? 'Atualize os dados do usuario selecionado.' : 'Preencha os dados para criar um novo usuario.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/users')}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
        >
          Voltar para listagem
        </button>
      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4">Carregando formulario...</div>
      ) : (
        <UserForm
          selectedUser={selectedUser}
          onSubmit={handleSubmit}
          onCancelEdit={() => navigate('/users')}
        />
      )}
    </div>
  );
}
