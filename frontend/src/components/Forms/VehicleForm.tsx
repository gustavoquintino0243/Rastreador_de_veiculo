import { FormEvent, useEffect, useState } from 'react';
import { CreateVehiclePayload, UpdateVehiclePayload } from '../../api/vehicles';
import {
  VehicleCatalogType,
  findBaseModel,
  getBrandsForType,
  getModelsForBrand,
  getVersionsForModel,
} from '../../data/vehicleCatalog';
import { User } from '../../types/user';
import { Vehicle } from '../../types/vehicle';

interface VehicleFormProps {
  selectedVehicle: Vehicle | null;
  users: User[];
  currentUserId?: number;
  isAdmin: boolean;
  onSubmit: (payload: CreateVehiclePayload | UpdateVehiclePayload) => Promise<void>;
  onCancelEdit: () => void;
}

const FIELD =
  'w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 transition-colors placeholder:text-slate-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50';

const LABEL = 'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500';

const initialForm: CreateVehiclePayload = {
  userId: 0,
  description: '',
  plate: '',
  vehicleType: 'CARRO',
  brand: '',
  model: '',
  year: new Date().getFullYear(),
  color: '',
  documentNumber: '',
  trackerCode: '',
  status: 'ATIVO',
};

export function VehicleForm({ selectedVehicle, users, currentUserId, isAdmin, onSubmit, onCancelEdit }: VehicleFormProps) {
  const [form, setForm] = useState<CreateVehiclePayload>(initialForm);
  const [baseModel, setBaseModel] = useState('');
  const [saving, setSaving] = useState(false);

  const catalogType = form.vehicleType as VehicleCatalogType;
  const availableBrands = getBrandsForType(catalogType);
  const availableModels = getModelsForBrand(form.brand ?? '', catalogType);
  const availableVersions = getVersionsForModel(form.brand ?? '', catalogType, baseModel);
  const brandInCatalog = availableBrands.includes(form.brand ?? '');

  useEffect(() => {
    if (!selectedVehicle) {
      setForm({ ...initialForm, userId: isAdmin ? (users[0]?.id ?? 0) : (currentUserId ?? 0) });
      setBaseModel('');
      return;
    }

    const brand = selectedVehicle.brand ?? '';
    const savedModel = selectedVehicle.model ?? '';
    const vehicleType = selectedVehicle.vehicleType as VehicleCatalogType;
    const detectedBase = findBaseModel(brand, vehicleType, savedModel);

    setBaseModel(detectedBase);
    setForm({
      userId: selectedVehicle.userId,
      description: selectedVehicle.description,
      plate: selectedVehicle.plate,
      vehicleType: selectedVehicle.vehicleType,
      brand,
      model: savedModel,
      year: selectedVehicle.year ?? new Date().getFullYear(),
      color: selectedVehicle.color ?? '',
      documentNumber: selectedVehicle.documentNumber ?? '',
      trackerCode: selectedVehicle.trackerCode,
      status: selectedVehicle.status,
    });
  }, [selectedVehicle, users, currentUserId, isAdmin]);

  const handleTypeChange = (vehicleType: string) => {
    setForm((prev) => ({ ...prev, vehicleType: vehicleType as CreateVehiclePayload['vehicleType'], brand: '', model: '' }));
    setBaseModel('');
  };

  const handleBrandChange = (brand: string) => {
    setForm((prev) => ({ ...prev, brand, model: '' }));
    setBaseModel('');
  };

  const handleBaseModelChange = (name: string) => {
    setBaseModel(name);
    setForm((prev) => ({ ...prev, model: '' }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    try {
      await onSubmit({
        ...form,
        brand: form.brand || undefined,
        model: form.model || undefined,
        color: form.color || undefined,
        documentNumber: form.documentNumber || undefined,
        year: form.year || undefined,
      });

      if (!selectedVehicle) {
        setForm({ ...initialForm, userId: isAdmin ? (users[0]?.id ?? 0) : (currentUserId ?? 0) });
        setBaseModel('');
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">

      {/* Proprietario */}
      {isAdmin && (
        <div>
          <p className="mb-3 text-sm font-semibold text-slate-700">Proprietario</p>
          <div>
            <label className={LABEL}>Usuario responsavel</label>
            <select
              className={FIELD}
              value={form.userId}
              onChange={(e) => setForm((prev) => ({ ...prev, userId: Number(e.target.value) }))}
              required
            >
              <option value={0} disabled>Selecione um usuario</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.email})
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Identificacao */}
      <div>
        <p className="mb-3 text-sm font-semibold text-slate-700">Identificacao</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className={LABEL}>Descricao *</label>
            <input
              className={FIELD}
              placeholder="Ex: Carro do Joao"
              value={form.description}
              onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className={LABEL}>Placa *</label>
            <input
              className={FIELD}
              placeholder="ABC-1234"
              value={form.plate}
              onChange={(e) => setForm((prev) => ({ ...prev, plate: e.target.value.toUpperCase() }))}
              required
            />
          </div>
          <div>
            <label className={LABEL}>Codigo rastreador / IMEI *</label>
            <input
              className={FIELD}
              placeholder="Ex: 863719050123456"
              value={form.trackerCode}
              onChange={(e) => setForm((prev) => ({ ...prev, trackerCode: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className={LABEL}>Status</label>
            <select
              className={FIELD}
              value={form.status}
              onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value as NonNullable<CreateVehiclePayload['status']> }))}
            >
              <option value="ATIVO">Ativo</option>
              <option value="INATIVO">Inativo</option>
              <option value="BLOQUEADO">Bloqueado</option>
            </select>
          </div>
        </div>
      </div>

      {/* Dados do veiculo */}
      <div>
        <p className="mb-3 text-sm font-semibold text-slate-700">Dados do veiculo</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          <div>
            <label className={LABEL}>Tipo</label>
            <select
              className={FIELD}
              value={form.vehicleType}
              onChange={(e) => handleTypeChange(e.target.value)}
            >
              <option value="CARRO">Carro</option>
              <option value="MOTO">Moto</option>
              <option value="CAMINHAO">Caminhao</option>
              <option value="VAN">Van</option>
              <option value="ONIBUS">Onibus</option>
              <option value="OUTRO">Outro</option>
            </select>
          </div>

          <div>
            <label className={LABEL}>Marca</label>
            {availableBrands.length > 0 ? (
              <select
                className={FIELD}
                value={form.brand ?? ''}
                onChange={(e) => handleBrandChange(e.target.value)}
              >
                <option value="">Selecione a marca</option>
                {availableBrands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            ) : (
              <input
                className={FIELD}
                placeholder="Marca"
                value={form.brand ?? ''}
                onChange={(e) => setForm((prev) => ({ ...prev, brand: e.target.value }))}
              />
            )}
          </div>

          {brandInCatalog && availableModels.length > 0 && (
            <div>
              <label className={LABEL}>Modelo</label>
              <select
                className={FIELD}
                value={baseModel}
                onChange={(e) => handleBaseModelChange(e.target.value)}
              >
                <option value="">Selecione o modelo</option>
                {availableModels.map((m) => (
                  <option key={m.name} value={m.name}>{m.name}</option>
                ))}
              </select>
            </div>
          )}

          {brandInCatalog && baseModel && availableVersions.length > 0 ? (
            <div>
              <label className={LABEL}>Versao / Motorizacao</label>
              <select
                className={FIELD}
                value={form.model ?? ''}
                onChange={(e) => setForm((prev) => ({ ...prev, model: e.target.value }))}
              >
                <option value="">Selecione a versao</option>
                {availableVersions.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </div>
          ) : !brandInCatalog ? (
            <div>
              <label className={LABEL}>Modelo</label>
              <input
                className={FIELD}
                placeholder="Ex: 307, Gol, CG 160"
                value={form.model ?? ''}
                onChange={(e) => setForm((prev) => ({ ...prev, model: e.target.value }))}
              />
            </div>
          ) : null}

          <div>
            <label className={LABEL}>Ano</label>
            <input
              className={FIELD}
              placeholder="Ex: 2024"
              type="number"
              min={1950}
              max={new Date().getFullYear() + 1}
              value={form.year ?? ''}
              onChange={(e) => setForm((prev) => ({ ...prev, year: Number(e.target.value) || undefined }))}
            />
          </div>

          <div>
            <label className={LABEL}>Cor</label>
            <input
              className={FIELD}
              placeholder="Ex: Prata"
              value={form.color ?? ''}
              onChange={(e) => setForm((prev) => ({ ...prev, color: e.target.value }))}
            />
          </div>

          <div className="md:col-span-2">
            <label className={LABEL}>Numero do documento (RENAVAM / CHASSI)</label>
            <input
              className={FIELD}
              placeholder="Ex: 01234567890"
              value={form.documentNumber ?? ''}
              onChange={(e) => setForm((prev) => ({ ...prev, documentNumber: e.target.value }))}
            />
          </div>
        </div>
      </div>

      {/* Acoes */}
      <div className="flex flex-wrap gap-3 border-t border-slate-100 pt-4">
        <button
          type="submit"
          disabled={saving}
          className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-opacity disabled:opacity-60"
        >
          {saving ? 'Salvando...' : selectedVehicle ? 'Salvar alteracoes' : 'Cadastrar veiculo'}
        </button>
        <button
          type="button"
          onClick={onCancelEdit}
          className="rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
