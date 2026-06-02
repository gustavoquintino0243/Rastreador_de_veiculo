import { useEffect, useMemo, useState } from 'react';
import { Car, CheckCircle2, Users2, Wifi, WifiOff, XCircle } from 'lucide-react';
import { dashboardApi } from '../../api/dashboard';
import { useAuth } from '../../hooks/useAuth';
import { AdminDashboardMetrics, ClientDashboardMetrics } from '../../types/dashboard';

const cardThemes = [
  { gradient: 'from-indigo-500 to-violet-600', Icon: Users2, bg: 'bg-indigo-50', iconColor: 'text-indigo-500', border: 'border-indigo-100' },
  { gradient: 'from-sky-500 to-blue-600', Icon: Car, bg: 'bg-sky-50', iconColor: 'text-sky-500', border: 'border-sky-100' },
  { gradient: 'from-emerald-500 to-teal-600', Icon: CheckCircle2, bg: 'bg-emerald-50', iconColor: 'text-emerald-500', border: 'border-emerald-100' },
  { gradient: 'from-rose-500 to-pink-600', Icon: XCircle, bg: 'bg-rose-50', iconColor: 'text-rose-500', border: 'border-rose-100' },
  { gradient: 'from-amber-400 to-orange-500', Icon: Wifi, bg: 'bg-amber-50', iconColor: 'text-amber-500', border: 'border-amber-100' },
  { gradient: 'from-slate-400 to-slate-600', Icon: WifiOff, bg: 'bg-slate-100', iconColor: 'text-slate-400', border: 'border-slate-200' },
];

export function DashboardPage() {
  const { user } = useAuth();
  const [metrics, setMetrics] = useState<AdminDashboardMetrics | ClientDashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await dashboardApi.getMetrics();
        setMetrics(response);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, []);

  const cards = useMemo(() => {
    if (!metrics || !user) {
      return [] as Array<{ label: string; value: number }>;
    }

    if (user.role === 'ADMIN') {
      const m = metrics as AdminDashboardMetrics;
      return [
        { label: 'Total de Usuários', value: m.totalUsers ?? 0 },
        { label: 'Total de Veículos', value: m.totalVehicles ?? 0 },
        { label: 'Veículos Ativos', value: m.activeVehicles ?? 0 },
        { label: 'Veículos Inativos', value: m.inactiveVehicles ?? 0 },
        { label: 'Veículos Online', value: m.onlineVehicles ?? 0 },
        { label: 'Veículos Offline', value: m.offlineVehicles ?? 0 },
      ];
    }

    const m = metrics as ClientDashboardMetrics;
    return [
      { label: 'Meus Veículos', value: m.myVehicles ?? 0 },
      { label: 'Veículos Ativos', value: m.activeVehicles ?? 0 },
      { label: 'Veículos Online', value: m.onlineVehicles ?? 0 },
      { label: 'Veículos Offline', value: m.offlineVehicles ?? 0 },
    ];
  }, [metrics, user]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Dashboard</h2>
        <p className="mt-0.5 text-sm text-slate-500">Resumo operacional da frota monitorada.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((card, index) => {
            const theme = cardThemes[index % cardThemes.length];
            const { Icon } = theme;
            return (
              <div
                key={card.label}
                className={`relative overflow-hidden rounded-2xl border ${theme.border} bg-white p-5 shadow-soft transition-shadow hover:shadow-md`}
              >
                <div className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${theme.gradient}`} />
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{card.label}</p>
                    <h3 className="mt-2 text-4xl font-bold text-slate-900">{card.value}</h3>
                  </div>
                  <div className={`rounded-xl ${theme.bg} p-2.5`}>
                    <Icon size={22} className={theme.iconColor} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
