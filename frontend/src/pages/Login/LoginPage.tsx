import { FormEvent, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { authApi, RegisterPayload } from '../../api/auth';
import { useAuth } from '../../hooks/useAuth';

type ActiveView = 'login' | 'register' | 'forgot';

// ── Helpers de validação ────────────────────────────────────────────
function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function validateCPF(cpf: string): boolean {
  const c = cpf.replace(/\D/g, '');
  if (c.length !== 11 || /^(\d)\1+$/.test(c)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(c[i]) * (10 - i);
  let r = (sum * 10) % 11;
  if (r === 10 || r === 11) r = 0;
  if (r !== parseInt(c[9])) return false;
  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(c[i]) * (11 - i);
  r = (sum * 10) % 11;
  if (r === 10 || r === 11) r = 0;
  return r === parseInt(c[10]);
}

function maskCPF(value: string): string {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 3) return d;
  if (d.length <= 6) return `${d.slice(0, 3)}.${d.slice(3)}`;
  if (d.length <= 9) return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6)}`;
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`;
}

function maskPhone(value: string): string {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (!d.length) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function getApiErrorMessage(error: unknown, fallbackMessage: string): string {
  const err = error as {
    response?: { data?: { message?: string | string[] } };
    request?: unknown;
  };

  if (!err.response && err.request) {
    return 'Falha de conexão com o servidor. Verifique internet/rede e tente novamente.';
  }

  const message = err.response?.data?.message;

  if (typeof message === 'string' && message.trim()) {
    return message;
  }

  if (Array.isArray(message) && message.length > 0) {
    return message.join(' | ');
  }

  return fallbackMessage;
}

// ── Ícones olho ─────────────────────────────────────────────────────
function EyeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  );
}

const features = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Rastreamento ao Vivo',
    desc: 'Visualize a posição exata dos seus veículos em tempo real no mapa.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Seu Veículo Seguro',
    desc: 'Alertas instantâneos de movimentação suspeita e saída de área.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Relatórios Detalhados',
    desc: 'Histórico completo de rotas, paradas e quilometragem percorrida.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>
    ),
    title: 'Alertas em Tempo Real',
    desc: 'Notificações imediatas sobre eventos críticos da sua frota.',
  },
];

export function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [activeView, setActiveView] = useState<ActiveView>('login');

  // Login state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [loginEmailTouched, setLoginEmailTouched] = useState(false);

  // Register state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regCpf, setRegCpf] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirm, setRegConfirm] = useState('');
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');
  const [showRegPass, setShowRegPass] = useState(false);
  const [showRegConfirm, setShowRegConfirm] = useState(false);
  const [regEmailTouched, setRegEmailTouched] = useState(false);
  const [regCpfTouched, setRegCpfTouched] = useState(false);

  // Forgot state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotError, setForgotError] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState('');
  const [forgotEmailTouched, setForgotEmailTouched] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const loginEmailError = loginEmailTouched && loginEmail && !validateEmail(loginEmail)
    ? 'Informe um e-mail válido.' : '';

  const regEmailError = regEmailTouched && regEmail && !validateEmail(regEmail)
    ? 'Informe um e-mail válido.' : '';

  const regCpfError = regCpfTouched && regCpf && regCpf.replace(/\D/g, '').length === 11 && !validateCPF(regCpf)
    ? 'CPF inválido.' : '';

  const forgotEmailError = forgotEmailTouched && forgotEmail && !validateEmail(forgotEmail)
    ? 'Informe um e-mail válido.' : '';

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoginEmailTouched(true);
    const normalizedLoginEmail = loginEmail.trim();
    if (!validateEmail(normalizedLoginEmail)) return;
    setLoginLoading(true);
    setLoginError('');
    try {
      await login({ email: normalizedLoginEmail, password: loginPassword });
      navigate('/dashboard', { replace: true });
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } })?.response?.status;
      if (status === 401) {
        setLoginError('Credenciais inválidas. Verifique e-mail e senha.');
      } else {
        setLoginError(getApiErrorMessage(err, 'Erro ao fazer login. Tente novamente.'));
      }
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setRegEmailTouched(true);
    setRegCpfTouched(true);
    const normalizedRegEmail = regEmail.trim();
    if (!validateEmail(normalizedRegEmail)) return;
    if (!validateCPF(regCpf)) { setRegError('CPF inválido. Verifique o número informado.'); return; }
    if (regPassword !== regConfirm) { setRegError('As senhas não coincidem.'); return; }
    if (regPassword.length < 6) { setRegError('A senha deve ter no mínimo 6 caracteres.'); return; }
    setRegLoading(true);
    setRegError('');
    setRegSuccess('');
    try {
      const payload: RegisterPayload = {
        name: regName,
        email: normalizedRegEmail,
        password: regPassword,
        cpf: regCpf.replace(/\D/g, ''),
        phone: regPhone || undefined,
      };
      const data = await authApi.register(payload);
      const { tokenStorage } = await import('../../api/http');
      tokenStorage.setTokens(data.accessToken, data.refreshToken);
      navigate('/dashboard', { replace: true });
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setRegError(typeof msg === 'string' ? msg : 'Erro ao criar conta. Verifique os dados informados.');
    } finally {
      setRegLoading(false);
    }
  };

  const handleForgot = async (e: FormEvent) => {
    e.preventDefault();
    setForgotEmailTouched(true);
    const normalizedForgotEmail = forgotEmail.trim();
    if (!validateEmail(normalizedForgotEmail)) return;
    setForgotLoading(true);
    setForgotError('');
    setForgotSuccess('');
    try {
      const res = await authApi.forgotPassword(normalizedForgotEmail);
      setForgotSuccess(res.message);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setForgotError(typeof msg === 'string' ? msg : 'Erro ao processar solicitação.');
    } finally {
      setForgotLoading(false);
    }
  };

  const inputBase =
    'w-full rounded-2xl border px-4 py-3 text-sm text-slate-800 shadow-sm outline-none transition duration-200 placeholder:text-slate-400';
  const inputNormal = `${inputBase} border-slate-200/80 bg-white/90 hover:border-slate-300 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100/70`;
  const inputError  = `${inputBase} border-red-400/90 bg-red-50/90 focus:border-red-500 focus:ring-4 focus:ring-red-100`;
  const primaryButtonClass =
    'w-full rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-600 py-3 font-semibold text-white shadow-[0_14px_32px_-16px_rgba(99,102,241,0.7)] transition duration-200 hover:-translate-y-0.5 hover:from-indigo-600 hover:to-violet-700 hover:shadow-[0_18px_36px_-16px_rgba(99,102,241,0.85)] active:translate-y-0 active:scale-[0.99] disabled:translate-y-0 disabled:opacity-60';

  return (
    <div className="flex min-h-screen">
      {/* ── Painel esquerdo ─────────────────────────────── */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-800 p-10 lg:flex lg:w-1/2">
        {/* Decoração de fundo */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-white/5" />
          <div className="absolute -bottom-16 -right-16 h-96 w-96 rounded-full bg-white/5" />
          <div className="absolute left-1/2 top-1/3 h-40 w-40 -translate-x-1/2 rounded-full bg-white/5" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-white">FleetSense</span>
        </div>

        {/* Conteúdo central */}
        <div className="relative">
          <h2 className="text-4xl font-bold leading-snug text-white">
            Sua frota sempre<br />sob controle
          </h2>
          <p className="mt-4 text-base leading-relaxed text-indigo-200/80">
            Plataforma completa de rastreamento e gestão de veículos com monitoramento em tempo real.
          </p>

          <div className="mt-10 grid gap-4">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-4 rounded-xl bg-white/10 p-4 backdrop-blur-sm">
                <div className="mt-0.5 flex-shrink-0 text-indigo-300">{f.icon}</div>
                <div>
                  <p className="font-semibold text-white">{f.title}</p>
                  <p className="mt-0.5 text-sm text-indigo-200/70">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Rodapé */}
        <p className="relative text-xs text-indigo-300/50">
          © {new Date().getFullYear()} FleetSense. Todos os direitos reservados.
        </p>
      </div>

      {/* ── Painel direito ──────────────────────────────── */}
      <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-indigo-50/40 p-6 sm:p-10">
        {/* Decoração de fundo */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-10 top-12 h-44 w-44 rounded-full bg-indigo-100/50 blur-3xl" />
          <div className="absolute -right-10 bottom-10 h-52 w-52 rounded-full bg-violet-100/50 blur-3xl" />
        </div>

        {/* Logo mobile */}
        <div className="relative mb-8 flex items-center gap-2.5 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-900/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-wide text-slate-700">RastreadorVeicular</span>
        </div>

        <div className="relative w-full max-w-md">
          <div className="rounded-3xl border border-slate-200/70 bg-white/90 p-4 shadow-[0_30px_60px_-35px_rgba(15,23,42,0.35)] backdrop-blur-sm sm:p-5">

          <div className="rounded-2xl border border-slate-100 bg-white px-2 pb-2 pt-1 sm:px-3 sm:pb-3">
          {/* ── View: Login ── */}
          {activeView === 'login' && (
            <div>
              <h1 className="text-2xl font-bold text-slate-800 sm:text-[1.75rem]">Bem-vindo de volta</h1>
              <p className="mt-1.5 text-sm text-slate-500">Acesse sua conta para continuar</p>

              <form className="mt-6 space-y-5" onSubmit={handleLogin}>
                {/* E-mail */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">E-mail</label>
                  <input
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    inputMode="email"
                    className={loginEmailError ? inputError : inputNormal}
                    placeholder="seu@email.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    onBlur={() => setLoginEmailTouched(true)}
                    required
                  />
                  {loginEmailError && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {loginEmailError}
                    </p>
                  )}
                </div>

                {/* Senha */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">Senha</label>                    
                  </div>
                  <div className="relative">
                    <input
                      type={showLoginPass ? 'text' : 'password'}
                      autoComplete="current-password"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      className={`${inputNormal} pr-10`}
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => setShowLoginPass((v) => !v)}
                      className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 transition hover:text-slate-600"
                      aria-label={showLoginPass ? 'Ocultar senha' : 'Mostrar senha'}
                    >
                      {showLoginPass ? <EyeOffIcon /> : <EyeIcon />}
                    </button>
                     <button
                      type="button"
                      onClick={() => setActiveView('forgot')}
                  className="font-semibold text-indigo-600 transition hover:text-indigo-800 hover:underline"
                    >
                      Esqueceu a senha?
                    </button>
                  </div>
                </div>

                {loginError && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    {loginError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loginLoading}
                  className={primaryButtonClass}
                >
                  {loginLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Entrando...
                    </span>
                  ) : 'Entrar'}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-500">
                Não tem uma conta?{' '}
                <button
                  type="button"
                  onClick={() => setActiveView('register')}
                  className="font-semibold text-indigo-600 transition hover:text-indigo-800 hover:underline"
                >
                  Criar conta
                </button>
              </p>
            </div>
          )}

          {/* ── View: Cadastro ── */}
          {activeView === 'register' && (
            <div>
              <h1 className="text-2xl font-bold text-slate-800 sm:text-[1.75rem]">Criar conta</h1>
              <p className="mt-1.5 text-sm text-slate-500">Preencha os dados para se cadastrar</p>

              <form className="mt-6 space-y-3.5" onSubmit={handleRegister}>
                {/* Nome */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">Nome completo</label>
                  <input
                    type="text"
                    autoComplete="name"
                    className={inputNormal}
                    placeholder="João da Silva"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    required
                  />
                </div>

                {/* E-mail */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">E-mail</label>
                  <input
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    inputMode="email"
                    className={regEmailError ? inputError : inputNormal}
                    placeholder="seu@email.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    onBlur={() => setRegEmailTouched(true)}
                    required
                  />
                  {regEmailError && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {regEmailError}
                    </p>
                  )}
                </div>

                {/* CPF */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">CPF</label>
                  <input
                    type="text"
                    inputMode="numeric"
                    className={regCpfError ? inputError : inputNormal}
                    placeholder="000.000.000-00"
                    value={regCpf}
                    onChange={(e) => setRegCpf(maskCPF(e.target.value))}
                    onBlur={() => setRegCpfTouched(true)}
                    maxLength={14}
                    required
                  />
                  {regCpfError && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {regCpfError}
                    </p>
                  )}
                </div>

                {/* Telefone */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">
                    Telefone <span className="text-slate-400 font-normal">(opcional)</span>
                  </label>
                  <input
                    type="tel"
                    autoComplete="tel"
                    className={inputNormal}
                    placeholder="(11) 99999-9999"
                    value={regPhone}
                    onChange={(e) => setRegPhone(maskPhone(e.target.value))}
                  />
                </div>

                {/* Senha */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">Senha</label>
                  <div className="relative">
                    <input
                      type={showRegPass ? 'text' : 'password'}
                      autoComplete="new-password"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      className={`${inputNormal} pr-10`}
                      placeholder="Mínimo 6 caracteres"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => setShowRegPass((v) => !v)}
                      className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 transition hover:text-slate-600"
                      aria-label={showRegPass ? 'Ocultar senha' : 'Mostrar senha'}
                    >
                      {showRegPass ? <EyeOffIcon /> : <EyeIcon />}
                    </button>
                  </div>
                </div>

                {/* Confirmar Senha */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">Confirmar senha</label>
                  <div className="relative">
                    <input
                      type={showRegConfirm ? 'text' : 'password'}
                      autoComplete="new-password"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      className={`${regConfirm && regPassword !== regConfirm ? inputError : inputNormal} pr-10`}
                      placeholder="Repita a senha"
                      value={regConfirm}
                      onChange={(e) => setRegConfirm(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      tabIndex={-1}
                      onClick={() => setShowRegConfirm((v) => !v)}
                      className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 transition hover:text-slate-600"
                      aria-label={showRegConfirm ? 'Ocultar senha' : 'Mostrar senha'}
                    >
                      {showRegConfirm ? <EyeOffIcon /> : <EyeIcon />}
                    </button>
                  </div>
                  {regConfirm && regPassword !== regConfirm && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      As senhas não coincidem.
                    </p>
                  )}
                </div>

                {regError && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    {regError}
                  </div>
                )}
                {regSuccess && (
                  <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-3.5 py-2.5 text-sm text-green-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {regSuccess}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={regLoading}
                  className={primaryButtonClass}
                >
                  {regLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Criando conta...
                    </span>
                  ) : 'Criar conta'}
                </button>
              </form>

              <p className="mt-5 text-center text-sm text-slate-500">
                Já tem uma conta?{' '}
                <button
                  type="button"
                  onClick={() => setActiveView('login')}
                  className="font-semibold text-indigo-600 transition hover:text-indigo-800 hover:underline"
                >
                  Entrar
                </button>
              </p>
            </div>
          )}

          {/* ── View: Recuperar Senha ── */}
          {activeView === 'forgot' && (
            <div>
              <h1 className="text-2xl font-bold text-slate-800 sm:text-[1.75rem]">Recuperar senha</h1>
              <p className="mt-1.5 text-sm text-slate-500">
                Informe seu e-mail e enviaremos as instruções de redefinição.
              </p>

              <form className="mt-6 space-y-4" onSubmit={handleForgot}>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-slate-700">E-mail cadastrado</label>
                  <input
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    inputMode="email"
                    className={forgotEmailError ? inputError : inputNormal}
                    placeholder="seu@email.com"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    onBlur={() => setForgotEmailTouched(true)}
                    required
                  />
                  {forgotEmailError && (
                    <p className="mt-1 flex items-center gap-1 text-xs text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {forgotEmailError}
                    </p>
                  )}
                </div>

                {forgotError && (
                  <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    {forgotError}
                  </div>
                )}
                {forgotSuccess && (
                  <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-3.5 py-2.5 text-sm text-green-700">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {forgotSuccess}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={forgotLoading}
                  className={primaryButtonClass}
                >
                  {forgotLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Enviando...
                    </span>
                  ) : 'Enviar instruções'}
                </button>
              </form>

              <p className="mt-6 text-center text-sm text-slate-500">
                Lembrou a senha?{' '}
                <button
                  type="button"
                  onClick={() => setActiveView('login')}
                  className="font-semibold text-indigo-600 transition hover:text-indigo-800 hover:underline"
                >
                  Voltar ao login
                </button>
              </p>
            </div>
          )}
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}
