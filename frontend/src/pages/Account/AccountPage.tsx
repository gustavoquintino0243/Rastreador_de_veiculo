import { FormEvent, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usersApi } from '../../api/users';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../hooks/useToast';

interface AccountForm {
  name: string;
  email: string;
  cpf: string;
  phone: string;
  mobile: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  password: string;
}

const initialForm: AccountForm = {
  name: '',
  email: '',
  cpf: '',
  phone: '',
  mobile: '',
  address: '',
  city: '',
  state: '',
  zipcode: '',
  password: '',
};

export function AccountPage() {
  const navigate = useNavigate();
  const { user, setUser, logout } = useAuth();
  const { success, error, info } = useToast();
  const [form, setForm] = useState<AccountForm>(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const me = await usersApi.getMe();
        setUser(me);
        setForm({
          name: me.name,
          email: me.email,
          cpf: me.cpf,
          phone: me.phone ?? '',
          mobile: me.mobile ?? '',
          address: me.address ?? '',
          city: me.city ?? '',
          state: me.state ?? '',
          zipcode: me.zipcode ?? '',
          password: '',
        });
      } catch {
        error('Nao foi possivel carregar sua conta.');
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [setUser, error]);

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);

    try {
      const payload = {
        ...form,
        password: form.password || undefined,
        phone: form.phone || undefined,
        mobile: form.mobile || undefined,
        address: form.address || undefined,
        city: form.city || undefined,
        state: form.state || undefined,
        zipcode: form.zipcode || undefined,
      };

      const updatedUser = await usersApi.updateMe(payload);
      setUser(updatedUser);
      setForm((prev) => ({ ...prev, password: '' }));
      success('Dados da conta atualizados com sucesso.');
    } catch {
      error('Falha ao atualizar sua conta.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm('Deseja realmente deletar sua conta? Esta acao nao pode ser desfeita.')) {
      return;
    }

    try {
      await usersApi.deleteMe();
      info('Conta removida com sucesso.');
      await logout();
      navigate('/login', { replace: true });
    } catch {
      error('Nao foi possivel deletar sua conta.');
    }
  };

  if (loading) {
    return <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />;
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Minha Conta</h2>
        <p className="mt-0.5 text-sm text-slate-500">Gerencie seus dados de login e perfil.</p>
      </div>

      <form onSubmit={handleSave} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
        <p className="mb-4 text-xs font-medium text-slate-400">
          Usuário: <span className="font-semibold text-slate-600">{user?.email}</span>
        </p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100" placeholder="Nome" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} required />
          <input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} required />
          <input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100" placeholder="Nova senha (opcional)" type="password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} />
          <input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100" placeholder="CPF" value={form.cpf} onChange={(e) => setForm((prev) => ({ ...prev, cpf: e.target.value }))} required />
          <input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100" placeholder="Telefone" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
          <input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100" placeholder="Celular" value={form.mobile} onChange={(e) => setForm((prev) => ({ ...prev, mobile: e.target.value }))} />
          <input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100" placeholder="Endereço" value={form.address} onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))} />
          <input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100" placeholder="Cidade" value={form.city} onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))} />
          <input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100" placeholder="Estado" value={form.state} maxLength={2} onChange={(e) => setForm((prev) => ({ ...prev, state: e.target.value.toUpperCase() }))} />
          <input className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-100" placeholder="CEP" value={form.zipcode} onChange={(e) => setForm((prev) => ({ ...prev, zipcode: e.target.value }))} />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button type="submit" disabled={saving} className="rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition hover:bg-indigo-600 disabled:opacity-60">
            {saving ? 'Salvando...' : 'Salvar alterações'}
          </button>
          <button type="button" onClick={handleDeleteAccount} className="rounded-xl border border-rose-200 bg-rose-50 px-5 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100">
            Deletar minha conta
          </button>
        </div>
      </form>
    </div>
  );
}
