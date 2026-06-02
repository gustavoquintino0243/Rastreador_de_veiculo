import { FormEvent, useEffect, useState } from 'react';
import { User as UserIcon, Lock, Phone, MapPin, Shield, Save, X } from 'lucide-react';
import { CreateUserPayload, UpdateUserPayload } from '../../api/users';
import { User } from '../../types/user';

interface UserFormProps {
  selectedUser: User | null;
  onSubmit: (payload: CreateUserPayload | UpdateUserPayload) => Promise<void>;
  onCancelEdit: () => void;
}

const initialForm: CreateUserPayload = {
  name: '',
  email: '',
  password: '',
  phone: '',
  mobile: '',
  cpf: '',
  address: '',
  city: '',
  state: '',
  zipcode: '',
  role: 'CLIENTE',
  status: 'ATIVO',
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-slate-500">{label}</label>
      {children}
    </div>
  );
}

function SectionLabel({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <div className="col-span-full flex items-center gap-2 border-b border-slate-100 pb-2 pt-1">
      <Icon size={14} className="text-primary" />
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{title}</span>
    </div>
  );
}

const inputClass =
  'rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 placeholder-slate-400 transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20';

const selectClass =
  'rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-800 transition focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20';

export function UserForm({ selectedUser, onSubmit, onCancelEdit }: UserFormProps) {
  const [form, setForm] = useState<CreateUserPayload>(initialForm);

  useEffect(() => {
    if (!selectedUser) {
      setForm(initialForm);
      return;
    }

    setForm({
      name: selectedUser.name,
      email: selectedUser.email,
      password: '',
      phone: selectedUser.phone ?? '',
      mobile: selectedUser.mobile ?? '',
      cpf: selectedUser.cpf,
      address: selectedUser.address ?? '',
      city: selectedUser.city ?? '',
      state: selectedUser.state ?? '',
      zipcode: selectedUser.zipcode ?? '',
      role: selectedUser.role,
      status: selectedUser.status,
    });
  }, [selectedUser]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const payload = {
      ...form,
      phone: form.phone || undefined,
      mobile: form.mobile || undefined,
      address: form.address || undefined,
      city: form.city || undefined,
      state: form.state || undefined,
      zipcode: form.zipcode || undefined,
    };

    if (selectedUser && !payload.password) {
      delete (payload as { password?: string }).password;
    }

    await onSubmit(payload);

    if (!selectedUser) {
      setForm(initialForm);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
      <div className="border-b border-slate-100 bg-gradient-to-r from-primary/5 to-transparent px-5 py-4">
        <h3 className="flex items-center gap-2 text-base font-semibold text-slate-800">
          <UserIcon size={16} className="text-primary" />
          {selectedUser ? 'Editar usuário' : 'Novo usuário'}
        </h3>
        <p className="mt-0.5 text-xs text-slate-400">
          {selectedUser ? 'Atualize os dados do usuário abaixo.' : 'Preencha os campos para cadastrar um novo usuário.'}
        </p>
      </div>

      <form onSubmit={submit} className="p-5">
        <div className="grid grid-cols-1 gap-x-4 gap-y-3 md:grid-cols-2">
          <SectionLabel icon={UserIcon} title="Dados Pessoais" />

          <Field label="Nome completo">
            <input className={inputClass} placeholder="Nome completo" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} required />
          </Field>
          <Field label="Email">
            <input className={inputClass} placeholder="email@exemplo.com" type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} required />
          </Field>
          <Field label={selectedUser ? 'Nova senha (opcional)' : 'Senha'}>
            <input className={inputClass} placeholder={selectedUser ? 'Deixe em branco para manter' : 'Senha de acesso'} type="password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} required={!selectedUser} />
          </Field>
          <Field label="CPF">
            <input className={inputClass} placeholder="000.000.000-00" value={form.cpf} onChange={(e) => setForm((prev) => ({ ...prev, cpf: e.target.value }))} required />
          </Field>

          <SectionLabel icon={Phone} title="Contato" />

          <Field label="Telefone">
            <input className={inputClass} placeholder="(00) 0000-0000" value={form.phone} onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))} />
          </Field>
          <Field label="Celular">
            <input className={inputClass} placeholder="(00) 00000-0000" value={form.mobile} onChange={(e) => setForm((prev) => ({ ...prev, mobile: e.target.value }))} />
          </Field>

          <SectionLabel icon={MapPin} title="Endereço" />

          <Field label="Endereço">
            <input className={inputClass} placeholder="Rua, número, complemento" value={form.address} onChange={(e) => setForm((prev) => ({ ...prev, address: e.target.value }))} />
          </Field>
          <Field label="Cidade">
            <input className={inputClass} placeholder="Cidade" value={form.city} onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))} />
          </Field>
          <Field label="Estado (UF)">
            <input className={inputClass} placeholder="UF" maxLength={2} value={form.state} onChange={(e) => setForm((prev) => ({ ...prev, state: e.target.value.toUpperCase() }))} />
          </Field>
          <Field label="CEP">
            <input className={inputClass} placeholder="00000-000" value={form.zipcode} onChange={(e) => setForm((prev) => ({ ...prev, zipcode: e.target.value }))} />
          </Field>

          <SectionLabel icon={Shield} title="Acesso" />

          <Field label="Perfil">
            <select className={selectClass} value={form.role} onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value as CreateUserPayload['role'] }))}>
              <option value="CLIENTE">CLIENTE</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </Field>
          <Field label="Status">
            <select className={selectClass} value={form.status} onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as NonNullable<CreateUserPayload['status']> }))}>
              <option value="ATIVO">ATIVO</option>
              <option value="INATIVO">INATIVO</option>
            </select>
          </Field>
        </div>

        <div className="mt-5 flex gap-2 border-t border-slate-100 pt-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-medium text-white transition hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <Save size={14} />
            {selectedUser ? 'Salvar alterações' : 'Cadastrar'}
          </button>
          {selectedUser && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 focus:outline-none"
            >
              <X size={14} />
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
