import { CarFront, LayoutDashboard, MapPinned, Radio, UserCog, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

interface NavItem {
  label: string;
  path: string;
  icon: JSX.Element;
  adminOnly?: boolean;
}

interface SidebarProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

export function Sidebar({ mobile = false, onNavigate }: SidebarProps) {
  const { user } = useAuth();

  const items: NavItem[] = [
    { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'Usuários', path: '/users', icon: <Users size={18} />, adminOnly: true },
    { label: 'Veículos', path: '/vehicles', icon: <CarFront size={18} /> },
    { label: 'Mapa ao Vivo', path: '/map', icon: <MapPinned size={18} /> },
    { label: 'Minha Conta', path: '/account', icon: <UserCog size={18} /> },
  ];

  return (
    <aside
      className={`w-64 shrink-0 flex-col bg-[#0f172a] p-5 ${
        mobile ? 'flex h-full' : 'hidden lg:flex'
      }`}
    >
      {/* Brand */}
      <div className="mb-8 flex items-center gap-3 px-1">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500 shadow-lg shadow-indigo-500/30">
          <Radio size={18} className="text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight text-white">FleetSense</h1>
          <p className="text-[11px] font-medium text-slate-400">Gestão de Frota</p>
        </div>
      </div>

      <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
        Menu
      </p>

      <nav className="flex flex-col gap-1">
        {items
          .filter((item) => !item.adminOnly || user?.role === 'ADMIN')
          .map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/25'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
      </nav>

      <div className="mt-auto pt-6">
        <div className="rounded-xl bg-white/5 px-3 py-2.5">
          <p className="text-xs font-semibold text-slate-300">FleetSense Pro</p>
          <p className="text-[10px] text-slate-500">v1.0.0 · Tempo Real</p>
        </div>
      </div>
    </aside>
  );
}
