import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AxiosError } from 'axios';
import { usersApi } from '../../api/users';
import { CreateVehiclePayload, UpdateVehiclePayload, vehiclesApi } from '../../api/vehicles';
import { VehicleForm } from '../../components/Forms/VehicleForm';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';
import { User } from '../../types/user';
import { Vehicle } from '../../types/vehicle';

export function VehicleFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const { success, error } = useToast();
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const isAdmin = useMemo(() => user?.role === 'ADMIN', [user]);
  const isEdit = useMemo(() => Boolean(id), [id]);
  const getErrorMessage = (err: unknown): string | null => {
    const message = (err as AxiosError<{ message?: string | string[] }>)?.response?.data?.message;

    if (!message) {
      return null;
    }

    if (Array.isArray(message)) {
      return message.join(' | ');
    }

    return message;
  };

  useEffect(() => {
    const loadData = async () => {
      if (isAdmin) {
        const response = await usersApi.list();
        setUsers(response.filter((item) => item.role === 'CLIENTE' || item.role === 'ADMIN'));
      }

      if (!id) {
        setSelectedVehicle(null);
        return;
      }

      setLoading(true);
      try {
        const response = await vehiclesApi.getById(Number(id));
        setSelectedVehicle(response);
      } catch {
        error('Nao foi possivel carregar o veiculo para edicao.');
        navigate('/vehicles');
      } finally {
        setLoading(false);
      }
    };

    void loadData();
  }, [id]);

  const handleSubmit = async (payload: CreateVehiclePayload | UpdateVehiclePayload) => {
    try {
      if (isEdit && id) {
        await vehiclesApi.update(Number(id), payload);
        success('Veiculo atualizado com sucesso.');
      } else {
        await vehiclesApi.create(payload as CreateVehiclePayload);
        success('Veiculo cadastrado com sucesso.');
      }
      navigate('/vehicles');
    } catch (err) {
      const apiMessage = getErrorMessage(err);
      error(apiMessage ?? (isEdit ? 'Falha ao atualizar veiculo.' : 'Falha ao cadastrar veiculo.'));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            {isEdit ? 'Editar veiculo' : 'Cadastrar veiculo'}
          </h2>
          <p className="text-sm text-slate-600">
            {isEdit
              ? 'Atualize os dados do veiculo selecionado.'
              : 'Preencha os dados para criar um novo veiculo.'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/vehicles')}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700"
        >
          Voltar para listagem
        </button>
      </div>

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4">Carregando formulario...</div>
      ) : (
        <VehicleForm
          selectedVehicle={selectedVehicle}
          users={users}
          currentUserId={user?.id}
          isAdmin={isAdmin}
          onSubmit={handleSubmit}
          onCancelEdit={() => navigate('/vehicles')}
        />
      )}
    </div>
  );
}
