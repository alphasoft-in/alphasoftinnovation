import { useState, useEffect } from 'react';
import { formatPeruDateTime } from '../lib/dateUtils.js';
import { printClaimPdf } from '../lib/claimPdf.js';

export default function AdminDashboard() {
  const [token, setToken] = useState(() =>
    typeof window !== 'undefined' ? sessionStorage.getItem('alphasoft_admin_token') || '' : ''
  );
  const [adminUser, setAdminUser] = useState(() => {
    if (typeof window === 'undefined') return null;
    const savedToken = sessionStorage.getItem('alphasoft_admin_token');
    if (!savedToken) return null;
    const savedEmail = sessionStorage.getItem('alphasoft_admin_email');
    return { email: savedEmail || 'rtipiani@gmail.com', role: 'Superadministrador' };
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [activeTab, setActiveTab] = useState(() =>
    typeof window !== 'undefined' ? sessionStorage.getItem('alphasoft_admin_tab') || 'overview' : 'overview'
  ); // 'overview' | 'portal' | 'catalog' | 'renewals' | 'claims' | 'contacts' | 'scans'

  useEffect(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('alphasoft_admin_tab', activeTab);
    }
  }, [activeTab]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [portalClients, setPortalClients] = useState([]);
  const [portalServices, setPortalServices] = useState([]);
  const [portalPayments, setPortalPayments] = useState([]);
  const [catalogItems, setCatalogItems] = useState([]);
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [editingCatalogId, setEditingCatalogId] = useState(null);
  const [catalogForm, setCatalogForm] = useState({
    name: '',
    category: 'Software',
    description: '',
    defaultPlan: 'Mensual',
    defaultPriceSoles: '',
  });
  const [isSavingCatalog, setIsSavingCatalog] = useState(false);
  const [paymentModalService, setPaymentModalService] = useState(null);
  const [paymentForm, setPaymentForm] = useState({ amountSoles: '', reference: 'Yape / Transferencia' });
  const [isRegisteringPayment, setIsRegisteringPayment] = useState(false);
  const [newService, setNewService] = useState({
    email: '',
    documentNumber: '',
    clientName: '',
    serviceName: '',
    planType: 'Mensual',
    amountSoles: '',
    nextRenewalDate: '',
    status: 'active',
  });
  const [isLookingUpDoc, setIsLookingUpDoc] = useState(false);
  const [isAssigning, setIsAssigning] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [claims, setClaims] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [scans, setScans] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');

  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'pending' | 'in_progress' | 'resolved'
  const [searchTerm, setSearchTerm] = useState('');

  const [selectedClaim, setSelectedClaim] = useState(null);
  const [responseStatus, setResponseStatus] = useState('resolved');
  const [responseText, setResponseText] = useState('');
  const [sendEmailToCustomer, setSendEmailToCustomer] = useState(true);
  const [isSavingClaim, setIsSavingClaim] = useState(false);
  const [saveMessage, setSaveMessage] = useState(null);

  useEffect(() => {
    if (token) {
      fetchDashboardData(token);
    }
  }, []);

  const fetchDashboardData = async (authToken) => {
    setIsLoadingData(true);
    setDataError('');
    try {
      const res = await fetch('/api/admin', {
        headers: {
          Authorization: `Bearer ${authToken}`
        }
      });

      if (res.status === 401) {
        handleLogout();
        return;
      }

      const data = await res.json();
      if (data.error && !data.claims) {
        setDataError(data.error);
      } else {
        setClaims(data.claims || []);
        setContacts(data.contacts || []);
        setScans(data.scans || []);
        if (data.error) setDataError(data.error);

        // Cargar clientes, servicios y pagos del portal + catálogo
        const [portalRes, catalogRes] = await Promise.all([
          fetch('/api/admin/portal', { headers: { Authorization: `Bearer ${authToken}` } }),
          fetch('/api/admin/catalog', { headers: { Authorization: `Bearer ${authToken}` } }),
        ]);
        if (portalRes.ok) {
          const portalData = await portalRes.json();
          setPortalClients(portalData.clients || []);
          setPortalServices(portalData.services || []);
          setPortalPayments(portalData.payments || []);
        }
        if (catalogRes.ok) {
          const catalogData = await catalogRes.json();
          setCatalogItems(catalogData.items || []);
        }
      }
    } catch (err) {
      setDataError('Error de conexión al cargar los registros.');
    } finally {
      setIsLoadingData(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (res.ok && data.token) {
        sessionStorage.setItem('alphasoft_admin_token', data.token);
        sessionStorage.setItem('alphasoft_admin_email', data.user?.email || email);
        setToken(data.token);
        setAdminUser(data.user);
        fetchDashboardData(data.token);
      } else {
        setLoginError(data.error || 'Credenciales incorrectas.');
      }
    } catch {
      setLoginError('Error de conexión con el servidor.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('alphasoft_admin_token');
    sessionStorage.removeItem('alphasoft_admin_email');
    setToken('');
    setAdminUser(null);
    setSelectedClaim(null);
  };

  const openClaimModal = (claim) => {
    setSelectedClaim(claim);
    setResponseStatus(claim.status === 'pending' ? 'resolved' : claim.status);
    setResponseText(claim.providerResponse || '');
    setSendEmailToCustomer(true);
    setSaveMessage(null);
  };

  const handleSaveClaimResponse = async (e) => {
    e.preventDefault();
    if (!selectedClaim) return;

    setIsSavingClaim(true);
    setSaveMessage(null);

    try {
      const res = await fetch('/api/admin', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          id: selectedClaim.id,
          status: responseStatus,
          providerResponse: responseText,
          sendEmailToCustomer,
          customerEmail: selectedClaim.email,
          fullName: selectedClaim.fullName,
          claimType: selectedClaim.claimType
        })
      });

      const data = await res.json();
      if (res.ok) {
        const updatedList = claims.map((c) =>
          c.id === selectedClaim.id
            ? {
                ...c,
                status: responseStatus,
                providerResponse: responseText,
                providerResponseDate: data.providerResponseDate
              }
            : c
        );
        setClaims(updatedList);
        setSelectedClaim({
          ...selectedClaim,
          status: responseStatus,
          providerResponse: responseText,
          providerResponseDate: data.providerResponseDate
        });
        setSaveMessage({
          type: 'success',
          text: data.emailSent
            ? 'Respuesta guardada y enviada por correo al consumidor.'
            : data.emailError
              ? `Respuesta guardada en BD (Aviso correo: ${data.emailError})`
              : 'Estado y respuesta guardados exitosamente.'
        });
      } else {
        setSaveMessage({ type: 'error', text: data.error || 'No se pudo actualizar.' });
      }
    } catch {
      setSaveMessage({ type: 'error', text: 'Error de red al guardar.' });
    } finally {
      setIsSavingClaim(false);
    }
  };

  const formatDate = (dateStr) => {
    return formatPeruDateTime(dateStr);
  };

  const getStatusBadge = (status) => {
    if (status === 'resolved') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          Atendido
        </span>
      );
    }
    if (status === 'in_progress') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
          En Proceso
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-red-50 text-red-700 border border-red-200">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
        Pendiente
      </span>
    );
  };

  // Vista 1: Login de Superadministrador (Tema Editorial Claro)
  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#F7F6F2] text-[#111113]">
        <div className="w-full max-w-md bg-white border border-zinc-200/80 rounded-xl p-7 sm:p-8 shadow-xs">
          <div className="mb-6">
            <div className="flex items-center gap-2.5 mb-5">
              <img
                src="/icons/logo-80.png"
                alt="AlphaSoft Logo"
                width="32"
                height="32"
                className="w-8 h-8 object-contain"
              />
              <span className="font-medium text-sm tracking-tight text-[#111113]">
                ALPHA<span className="text-[#EA580C]">SOFT</span>
              </span>
            </div>
            <span className="inline-block text-[11px] font-medium uppercase tracking-[0.14em] text-[#C2410C] mb-1.5">
              Acceso Interno
            </span>
            <h1 className="text-xl font-medium tracking-tight text-[#111113]">Panel de Administración</h1>
            <p className="text-xs text-[#52525B] mt-1">
              Gestión de reclamos, solicitudes comerciales y clientes.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                Correo de Superadministrador
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@empresa.com"
                className="w-full bg-[#FAFAF9] border border-zinc-200 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm text-[#111113] focus:bg-white focus:outline-none focus:border-[#EA580C]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#52525B] mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#FAFAF9] border border-zinc-200 rounded-lg pl-3.5 pr-12 py-2.5 text-xs sm:text-sm text-[#111113] focus:bg-white focus:outline-none focus:border-[#EA580C]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 text-xs font-medium cursor-pointer"
                >
                  {showPassword ? 'Ocultar' : 'Ver'}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs text-center font-medium">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-[#111113] hover:bg-[#EA580C] text-white font-medium py-2.5 rounded-lg text-xs sm:text-sm transition-colors cursor-pointer"
            >
              {isLoggingIn ? 'Verificando acceso...' : 'Ingresar al Panel'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Filtrado de reclamos
  const filteredClaims = claims.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !term ||
      (item.fullName || '').toLowerCase().includes(term) ||
      (item.documentNumber || '').toLowerCase().includes(term) ||
      (item.email || '').toLowerCase().includes(term) ||
      String(item.id).includes(term);
    return matchesStatus && matchesSearch;
  });

  const pendingClaimsCount = claims.filter((c) => c.status === 'pending').length;
  const resolvedClaimsCount = claims.filter((c) => c.status === 'resolved').length;

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-[#FBF9F6] text-slate-900">
      {/* Cabecera exclusiva de Backoffice Admin (Tema Claro) */}
      <header className="bg-white/95 border-b border-slate-200 sticky top-0 z-40 backdrop-blur-md shadow-xs">
        <div className="w-full px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/apple-touch-icon.png?v=2"
              alt="AlphaSoft Logo"
              className="w-8 h-8 object-contain"
            />
            <div className="flex flex-col leading-none">
              <span className="font-extrabold text-sm sm:text-base tracking-tight text-slate-900">
                ALPHA<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-600">SOFT</span>
                <span className="ml-2 text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 border border-orange-200">
                  Admin
                </span>
              </span>
              <span className="text-[10px] text-slate-500 mt-0.5">
                {adminUser?.email}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 text-xs font-medium border border-slate-200 transition-colors"
            >
              Ver Web ↗
            </a>
            <button
              onClick={() => fetchDashboardData(token)}
              disabled={isLoadingData}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium border border-slate-300 shadow-2xs transition-colors cursor-pointer"
            >
              {isLoadingData ? 'Actualizando...' : 'Actualizar Datos'}
            </button>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-medium border border-red-200 transition-colors cursor-pointer"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 min-h-0 bg-[#FBF9F6] overflow-hidden">
        {/* Sidebar Desktop & Mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-[#111111]/40 backdrop-blur-xs lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        <aside
          className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E5E0D8] flex flex-col transition-transform duration-200 lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="p-4 border-b border-[#F0ECE4] flex items-center justify-between lg:hidden">
            <span className="text-xs font-medium uppercase tracking-widest text-[#EA580C]">Menú Admin</span>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="text-[#666666] hover:text-[#111111] text-sm font-medium px-2"
            >
              ✕
            </button>
          </div>
          <nav className="flex-1 p-4 space-y-6 overflow-y-auto">
            <div>
              <p className="px-3 text-[10px] font-medium uppercase tracking-widest text-[#888888] mb-2">
                Gerencia
              </p>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('overview');
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    activeTab === 'overview'
                      ? 'bg-[#FFF4ED] text-[#EA580C] border border-[#FED7AA]/70'
                      : 'text-[#444444] hover:bg-[#FBF9F6] hover:text-[#111111] border border-transparent'
                  }`}
                >
                  <span>Resumen Gerencial</span>
                </button>
              </div>
            </div>

            <div>
              <p className="px-3 text-[10px] font-medium uppercase tracking-widest text-[#888888] mb-2">
                Gestión Comercial
              </p>
              <div className="space-y-1">
                {[
                  { id: 'portal', label: 'Clientes & Servicios', count: portalServices.length },
                  { id: 'catalog', label: 'Productos y Servicios', count: catalogItems.length },
                  { id: 'renewals', label: 'Renovaciones y Pagos', count: portalPayments.length },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      activeTab === item.id
                        ? 'bg-[#FFF4ED] text-[#EA580C] border border-[#FED7AA]/70'
                        : 'text-[#444444] hover:bg-[#FBF9F6] hover:text-[#111111] border border-transparent'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] ${
                        activeTab === item.id ? 'bg-[#EA580C]/15 text-[#EA580C]' : 'bg-[#F3EFE8] text-[#666666]'
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="px-3 text-[10px] font-medium uppercase tracking-widest text-[#888888] mb-2">
                Atención y Web
              </p>
              <div className="space-y-1">
                {[
                  { id: 'claims', label: 'Libro de Reclamaciones', count: claims.length },
                  { id: 'contacts', label: 'Solicitudes de Contacto', count: contacts.length },
                  { id: 'scans', label: 'Auditorías Web', count: scans.length },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      activeTab === item.id
                        ? 'bg-[#FFF4ED] text-[#EA580C] border border-[#FED7AA]/70'
                        : 'text-[#444444] hover:bg-[#FBF9F6] hover:text-[#111111] border border-transparent'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] ${
                        activeTab === item.id ? 'bg-[#EA580C]/15 text-[#EA580C]' : 'bg-[#F3EFE8] text-[#666666]'
                      }`}
                    >
                      {item.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </aside>

        {/* Contenido Principal */}
        <div className={`flex-1 min-w-0 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 transition-opacity duration-200 ${isLoadingData ? 'opacity-60 pointer-events-none' : 'opacity-100'}`}>
          <div className="lg:hidden mb-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="px-3.5 py-2 bg-white border border-[#E5E0D8] rounded-xl text-xs font-medium text-[#111111] shadow-2xs"
            >
              ☰ Menú de Navegación
            </button>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="bg-white border border-[#E5E0D8] rounded-2xl p-4 shadow-2xs">
              <p className="text-[11px] font-medium text-[#666666]">Servicios Activos</p>
              <p className="text-xl sm:text-2xl font-medium text-[#111111] mt-1">
                {portalServices.filter((s) => s.status === 'active').length}
              </p>
            </div>
            <div className="bg-white border border-[#E5E0D8] rounded-2xl p-4 shadow-2xs">
              <p className="text-[11px] font-medium text-[#666666]">Pagos Registrados</p>
              <p className="text-xl sm:text-2xl font-medium text-emerald-600 mt-1">{portalPayments.length}</p>
            </div>
            <div className="bg-white border border-[#E5E0D8] rounded-2xl p-4 shadow-2xs">
              <p className="text-[11px] font-medium text-[#666666]">Reclamos Pendientes</p>
              <p className="text-xl sm:text-2xl font-medium text-red-600 mt-1">{pendingClaimsCount}</p>
            </div>
            <div className="bg-white border border-[#E5E0D8] rounded-2xl p-4 shadow-2xs">
              <p className="text-[11px] font-medium text-[#666666]">Consultas de Contacto</p>
              <p className="text-xl sm:text-2xl font-medium text-[#EA580C] mt-1">{contacts.length}</p>
            </div>
          </div>

          {dataError && (
            <div className="mb-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium">
              {dataError}
            </div>
          )}

        {/* TAB: RESUMEN GERENCIAL */}
        {activeTab === 'overview' && (() => {
          const activeServices = portalServices.filter((s) => s.status === 'active');
          const mrrCents = activeServices.reduce((acc, s) => {
            if (s.planType === 'Mensual') return acc + (s.amountCents || 0);
            if (s.planType === 'Anual') return acc + Math.round((s.amountCents || 0) / 12);
            return acc;
          }, 0);
          const totalRevenueCents = portalPayments.reduce((acc, p) => acc + (p.amountCents || 0), 0);
          const now = Date.now();
          const in7Days = now + 7 * 24 * 60 * 60 * 1000;
          const upcomingRenewals = activeServices.filter((s) => {
            if (!s.nextRenewalDate) return false;
            const t = new Date(s.nextRenewalDate).getTime();
            return t <= in7Days;
          });
          const planCounts = {
            Mensual: activeServices.filter((s) => s.planType === 'Mensual').length,
            Anual: activeServices.filter((s) => s.planType === 'Anual').length,
            Único: activeServices.filter((s) => s.planType === 'Único').length,
          };
          const totalActive = activeServices.length || 1;

          return (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-[#E5E0D8] rounded-2xl p-5 shadow-2xs">
                  <p className="text-[11px] font-medium text-[#666666]">MRR Proyectado (Mensual)</p>
                  <p className="text-2xl font-semibold text-[#111111] mt-1.5">S/ {(mrrCents / 100).toFixed(2)}</p>
                  <p className="text-[11px] text-[#888888] mt-1">{activeServices.length} servicios activos</p>
                </div>
                <div className="bg-white border border-[#E5E0D8] rounded-2xl p-5 shadow-2xs">
                  <p className="text-[11px] font-medium text-[#666666]">Ingresos Cobrados</p>
                  <p className="text-2xl font-semibold text-emerald-600 mt-1.5">S/ {(totalRevenueCents / 100).toFixed(2)}</p>
                  <p className="text-[11px] text-[#888888] mt-1">{portalPayments.length} pagos registrados</p>
                </div>
                <div className="bg-white border border-[#E5E0D8] rounded-2xl p-5 shadow-2xs">
                  <p className="text-[11px] font-medium text-[#666666]">Cartera de Clientes</p>
                  <p className="text-2xl font-semibold text-[#111111] mt-1.5">{portalClients.length}</p>
                  <p className="text-[11px] text-[#888888] mt-1">{catalogItems.filter((i) => i.active).length} productos en catálogo</p>
                </div>
                <div className="bg-white border border-[#E5E0D8] rounded-2xl p-5 shadow-2xs">
                  <p className="text-[11px] font-medium text-[#666666]">Por Vencer (7 días)</p>
                  <p className="text-2xl font-semibold text-[#EA580C] mt-1.5">{upcomingRenewals.length}</p>
                  <p className="text-[11px] text-[#888888] mt-1">Requieren seguimiento</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="bg-white border border-[#E5E0D8] rounded-2xl p-5 shadow-2xs">
                  <h3 className="text-sm font-medium text-[#111111] mb-4">Distribución de Servicios por Plan</h3>
                  <div className="space-y-3.5">
                    {Object.entries(planCounts).map(([plan, count]) => {
                      const pct = Math.round((count / totalActive) * 100);
                      return (
                        <div key={plan}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-[#444444]">{plan}</span>
                            <span className="text-[#111111] font-medium">{count} ({activeServices.length ? pct : 0}%)</span>
                          </div>
                          <div className="h-2 bg-[#F3EFE8] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#EA580C] rounded-full transition-all"
                              style={{ width: `${activeServices.length ? pct : 0}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white border border-[#E5E0D8] rounded-2xl p-5 shadow-2xs">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-[#111111]">Próximas Renovaciones</h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('renewals')}
                      className="text-xs text-[#EA580C] hover:underline cursor-pointer"
                    >
                      Ver todas →
                    </button>
                  </div>
                  {upcomingRenewals.length === 0 ? (
                    <p className="text-xs text-[#888888] py-6 text-center">No hay renovaciones próximas en los siguientes 7 días.</p>
                  ) : (
                    <div className="divide-y divide-[#F0ECE4]">
                      {upcomingRenewals.slice(0, 5).map((svc) => {
                        const cl = portalClients.find((c) => c.id === svc.clientId);
                        return (
                          <div key={svc.id} className="py-2.5 flex items-center justify-between text-xs">
                            <div>
                              <p className="font-medium text-[#111111]">{cl?.name || cl?.email || 'Cliente'}</p>
                              <p className="text-[11px] text-[#666666]">{svc.serviceName}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-[#EA580C]">S/ {(svc.amountCents / 100).toFixed(2)}</p>
                              <p className="text-[11px] text-[#888888]">
                                {new Date(svc.nextRenewalDate).toLocaleDateString('es-PE', { timeZone: 'America/Lima' })}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })()}

        {/* TAB 4: CLIENTES & SERVICIOS DEL PORTAL */}
        {activeTab === 'portal' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-4 shadow-2xs">
              <div>
                <h3 className="text-sm font-medium text-slate-900">Clientes &amp; Servicios Contratados</h3>
                <p className="text-xs text-slate-500">Gestiona los sistemas activos y fechas de renovación del Portal de Clientes.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowAssignModal(true)}
                className="px-4 py-2 bg-slate-900 hover:bg-orange-600 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
              >
                + Asignar Servicio
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                      <th className="py-3.5 px-4">Cliente</th>
                      <th className="py-3.5 px-4">Servicio</th>
                      <th className="py-3.5 px-4">Plan</th>
                      <th className="py-3.5 px-4">Monto</th>
                      <th className="py-3.5 px-4">Próx. Renovación</th>
                      <th className="py-3.5 px-4">Estado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {isLoadingData && portalServices.length === 0 ? (
                      [1, 2, 3].map((n) => (
                        <tr key={n} className="animate-pulse">
                          <td className="py-3.5 px-4"><div className="h-3.5 w-32 bg-[#F3EFE8] rounded" /></td>
                          <td className="py-3.5 px-4"><div className="h-3.5 w-40 bg-[#F3EFE8] rounded" /></td>
                          <td className="py-3.5 px-4"><div className="h-3.5 w-16 bg-[#F3EFE8] rounded" /></td>
                          <td className="py-3.5 px-4"><div className="h-3.5 w-16 bg-[#F3EFE8] rounded" /></td>
                          <td className="py-3.5 px-4"><div className="h-3.5 w-20 bg-[#F3EFE8] rounded" /></td>
                          <td className="py-3.5 px-4"><div className="h-5 w-14 bg-[#F3EFE8] rounded-full" /></td>
                        </tr>
                      ))
                    ) : portalServices.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-slate-500">
                          No hay servicios asignados aún. Haz clic en &ldquo;+ Asignar Servicio&rdquo; para registrar uno.
                        </td>
                      </tr>
                    ) : (
                      portalServices.map((srv) => {
                        const cl = portalClients.find((c) => c.id === srv.clientId);
                        return (
                          <tr key={srv.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3.5 px-4">
                              <div className="font-medium text-slate-900">{cl ? cl.name : `Cliente #${srv.clientId}`}</div>
                              <div className="text-[11px] text-slate-500">{cl ? cl.email : ''}</div>
                            </td>
                            <td className="py-3.5 px-4 font-medium text-slate-900">{srv.serviceName}</td>
                            <td className="py-3.5 px-4 text-slate-600">{srv.planType}</td>
                            <td className="py-3.5 px-4 font-medium text-slate-900">S/ {(srv.amountCents / 100).toFixed(2)}</td>
                            <td className="py-3.5 px-4 text-slate-600">
                              {new Date(srv.nextRenewalDate).toLocaleDateString('es-PE', { timeZone: 'America/Lima' })}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                                srv.status === 'active'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                  : 'bg-orange-50 text-orange-700 border border-orange-200'
                              }`}>
                                {srv.status === 'active' ? 'Activo' : 'Por Renovar'}
                              </span>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Modal para Asignar Servicio */}
            {showAssignModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/60 backdrop-blur-sm p-4">
                <div className="w-full max-w-lg bg-white border border-[#E5E0D8] rounded-3xl p-6 sm:p-7 shadow-2xl">
                  <div className="flex items-start justify-between pb-4 mb-5 border-b border-[#F0ECE4]">
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-widest text-[#EA580C] mb-1">
                        Nuevo Registro
                      </span>
                      <h3 className="text-lg font-medium text-[#111111]">Asignar Servicio a Cliente</h3>
                      <p className="text-xs text-[#666666] mt-0.5">El cliente lo verá de inmediato en su Portal (/portal).</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAssignModal(false)}
                      className="w-8 h-8 rounded-full bg-[#FBF9F6] border border-[#E5E0D8] text-[#666666] hover:text-[#111111] hover:border-[#D4CEC3] flex items-center justify-center text-sm font-medium transition-colors cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>

                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setIsAssigning(true);
                      try {
                        const res = await fetch('/api/admin/portal', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify(newService),
                        });
                        if (res.ok) {
                          setNewService({
                            email: '',
                            clientName: '',
                            serviceName: '',
                            planType: 'Mensual',
                            amountSoles: '',
                            nextRenewalDate: '',
                            status: 'active',
                          });
                          setShowAssignModal(false);
                          await fetchDashboardData(token);
                        }
                      } finally {
                        setIsAssigning(false);
                      }
                    }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-[#333333] mb-1.5">DNI / RUC (RENIEC / SUNAT)</label>
                        <div className="relative">
                          <input
                            type="text"
                            maxLength={11}
                            placeholder="Ingresa 8 u 11 dígitos"
                            value={newService.documentNumber}
                            onChange={async (e) => {
                              const val = e.target.value.replace(/\D/g, '');
                              setNewService((prev) => ({ ...prev, documentNumber: val }));
                              if (val.length === 8 || val.length === 11) {
                                setIsLookingUpDoc(true);
                                try {
                                  const r = await fetch(`/api/lookup-doc?doc=${val}`);
                                  if (r.ok) {
                                    const d = await r.json();
                                    if (d.name) {
                                      setNewService((prev) => ({ ...prev, clientName: d.name }));
                                    }
                                  }
                                } finally {
                                  setIsLookingUpDoc(false);
                                }
                              }
                            }}
                            className="w-full bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#EA580C] focus:bg-white transition-colors"
                          />
                          {isLookingUpDoc && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-[#EA580C] font-medium">
                              Buscando...
                            </span>
                          )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#333333] mb-1.5">Correo del cliente *</label>
                        <input
                          type="email"
                          required
                          placeholder="cliente@empresa.com"
                          value={newService.email}
                          onChange={(e) => setNewService({ ...newService, email: e.target.value })}
                          className="w-full bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#EA580C] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#333333] mb-1.5">Nombre o Razón Social</label>
                      <input
                        type="text"
                        placeholder="Se completa automáticamente con DNI/RUC"
                        value={newService.clientName}
                        onChange={(e) => setNewService({ ...newService, clientName: e.target.value })}
                        className="w-full bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#EA580C] focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#333333] mb-1.5">Servicio Contratado *</label>
                      <div className="relative">
                        <select
                          required
                          value={newService.serviceName}
                          onChange={(e) => {
                            const selectedName = e.target.value;
                            const item = catalogItems.find((i) => i.name === selectedName);
                            if (item) {
                              setNewService((prev) => ({
                                ...prev,
                                serviceName: item.name,
                                planType: item.defaultPlan || prev.planType,
                                amountSoles: (item.defaultPriceCents / 100).toFixed(2),
                              }));
                            } else {
                              setNewService((prev) => ({ ...prev, serviceName: selectedName }));
                            }
                          }}
                          className="w-full appearance-none bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl pl-3.5 pr-9 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#EA580C] focus:bg-white transition-colors"
                        >
                          <option value="">
                            {catalogItems.filter((i) => i.active).length === 0
                              ? 'Primero agrega productos en "Productos y Servicios"'
                              : 'Selecciona un producto o servicio...'}
                          </option>
                          {catalogItems
                            .filter((i) => i.active)
                            .map((item) => (
                              <option key={item.id} value={item.name}>
                                {item.name} ({item.defaultPlan} · S/ {(item.defaultPriceCents / 100).toFixed(2)})
                              </option>
                            ))}
                        </select>
                        <svg className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#666666]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-[#333333] mb-1.5">Plan</label>
                        <div className="relative">
                          <select
                            value={newService.planType}
                            onChange={(e) => setNewService({ ...newService, planType: e.target.value })}
                            className="w-full appearance-none bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl pl-3.5 pr-9 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#EA580C] focus:bg-white transition-colors"
                          >
                            <option value="Mensual">Mensual</option>
                            <option value="Anual">Anual</option>
                            <option value="Único">Único</option>
                          </select>
                          <svg className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#666666]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#333333] mb-1.5">Monto (S/) *</label>
                        <input
                          type="number"
                          step="0.01"
                          required
                          placeholder="350.00"
                          value={newService.amountSoles}
                          onChange={(e) => setNewService({ ...newService, amountSoles: e.target.value })}
                          className="w-full bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] placeholder:text-[#999999] focus:outline-none focus:border-[#EA580C] focus:bg-white transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#333333] mb-1.5">Próx. Renovación</label>
                        <input
                          type="date"
                          value={newService.nextRenewalDate}
                          onChange={(e) => setNewService({ ...newService, nextRenewalDate: e.target.value })}
                          className="w-full bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#EA580C] focus:bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2.5 pt-4 border-t border-[#F0ECE4]">
                      <button
                        type="button"
                        onClick={() => setShowAssignModal(false)}
                        className="px-4 py-2.5 bg-[#FBF9F6] hover:bg-[#F3EFE8] border border-[#E5E0D8] text-[#444444] text-xs font-medium rounded-xl transition-colors cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        disabled={isAssigning}
                        className="px-5 py-2.5 bg-[#111111] hover:bg-[#EA580C] text-white text-xs font-medium rounded-xl transition-colors cursor-pointer"
                      >
                        {isAssigning ? 'Guardando...' : 'Guardar Servicio'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB: PRODUCTOS Y SERVICIOS */}
        {activeTab === 'catalog' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-[#E5E0D8] rounded-2xl p-4 shadow-2xs">
              <div>
                <h3 className="text-sm font-medium text-[#111111]">Catálogo de Productos y Servicios</h3>
                <p className="text-xs text-[#666666]">Administra tus planes, sistemas y tarifas base para asignarlos rápidamente.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingCatalogId(null);
                  setCatalogForm({ name: '', category: 'Software', description: '', defaultPlan: 'Mensual', defaultPriceSoles: '' });
                  setShowCatalogModal(true);
                }}
                className="px-4 py-2 bg-[#111111] hover:bg-[#EA580C] text-white text-xs font-medium rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
              >
                + Nuevo Producto / Servicio
              </button>
            </div>

            <div className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#F0ECE4] bg-[#FBF9F6] text-[11px] font-medium uppercase tracking-wider text-[#666666]">
                      <th className="py-3.5 px-4">Nombre</th>
                      <th className="py-3.5 px-4">Categoría</th>
                      <th className="py-3.5 px-4">Plan Base</th>
                      <th className="py-3.5 px-4">Precio Base</th>
                      <th className="py-3.5 px-4">Estado</th>
                      <th className="py-3.5 px-4 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0ECE4] text-xs">
                    {isLoadingData && catalogItems.length === 0 ? (
                      [1, 2, 3].map((n) => (
                        <tr key={n} className="animate-pulse">
                          <td className="py-3.5 px-4"><div className="h-3.5 w-36 bg-[#F3EFE8] rounded" /></td>
                          <td className="py-3.5 px-4"><div className="h-3.5 w-20 bg-[#F3EFE8] rounded" /></td>
                          <td className="py-3.5 px-4"><div className="h-3.5 w-16 bg-[#F3EFE8] rounded" /></td>
                          <td className="py-3.5 px-4"><div className="h-3.5 w-16 bg-[#F3EFE8] rounded" /></td>
                          <td className="py-3.5 px-4"><div className="h-5 w-14 bg-[#F3EFE8] rounded-full" /></td>
                          <td className="py-3.5 px-4"><div className="h-5 w-12 bg-[#F3EFE8] rounded ml-auto" /></td>
                        </tr>
                      ))
                    ) : catalogItems.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="py-10 text-center text-[#888888]">
                          No hay productos o servicios en el catálogo aún.
                        </td>
                      </tr>
                    ) : (
                      catalogItems.map((item) => (
                        <tr key={item.id} className="hover:bg-[#FBF9F6]/60">
                          <td className="py-3.5 px-4">
                            <div className="font-medium text-[#111111]">{item.name}</div>
                            {item.description && <div className="text-[11px] text-[#666666]">{item.description}</div>}
                          </td>
                          <td className="py-3.5 px-4 text-[#444444]">{item.category}</td>
                          <td className="py-3.5 px-4 text-[#444444]">{item.defaultPlan}</td>
                          <td className="py-3.5 px-4 font-medium text-[#111111]">
                            S/ {(item.defaultPriceCents / 100).toFixed(2)}
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${
                                item.active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {item.active ? 'Activo' : 'Inactivo'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <div className="inline-flex items-center justify-end gap-1.5">
                              <button
                                type="button"
                                title="Editar"
                                aria-label="Editar"
                                onClick={() => {
                                  setEditingCatalogId(item.id);
                                  setCatalogForm({
                                    name: item.name,
                                    category: item.category,
                                    description: item.description || '',
                                    defaultPlan: item.defaultPlan,
                                    defaultPriceSoles: (item.defaultPriceCents / 100).toFixed(2),
                                  });
                                  setShowCatalogModal(true);
                                }}
                                className="p-1.5 rounded-lg text-[#666666] hover:text-[#EA580C] hover:bg-[#FFF4ED] transition-colors cursor-pointer"
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                                </svg>
                              </button>
                              <button
                                type="button"
                                title="Eliminar"
                                aria-label="Eliminar"
                                onClick={async () => {
                                  if (!confirm('¿Eliminar este producto/servicio del catálogo?')) return;
                                  await fetch(`/api/admin/catalog?id=${item.id}`, {
                                    method: 'DELETE',
                                    headers: { Authorization: `Bearer ${token}` },
                                  });
                                  await fetchDashboardData(token);
                                }}
                                className="p-1.5 rounded-lg text-[#666666] hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {showCatalogModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/60 backdrop-blur-sm p-4">
                <div className="w-full max-w-md bg-white border border-[#E5E0D8] rounded-3xl p-6 shadow-2xl">
                  <div className="flex items-start justify-between pb-4 mb-5 border-b border-[#F0ECE4]">
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-widest text-[#EA580C] mb-1">
                        Catálogo
                      </span>
                      <h3 className="text-lg font-medium text-[#111111]">
                        {editingCatalogId ? 'Editar Producto / Servicio' : 'Nuevo Producto / Servicio'}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowCatalogModal(false)}
                      className="w-8 h-8 rounded-full bg-[#FBF9F6] border border-[#E5E0D8] text-[#666666] hover:text-[#111111] flex items-center justify-center text-sm font-medium cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setIsSavingCatalog(true);
                      try {
                        const res = await fetch('/api/admin/catalog', {
                          method: editingCatalogId ? 'PUT' : 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify(
                            editingCatalogId ? { id: editingCatalogId, ...catalogForm } : catalogForm
                          ),
                        });
                        if (res.ok) {
                          setShowCatalogModal(false);
                          await fetchDashboardData(token);
                        }
                      } finally {
                        setIsSavingCatalog(false);
                      }
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-medium text-[#333333] mb-1.5">Nombre *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Sistema ERP + Facturación"
                        value={catalogForm.name}
                        onChange={(e) => setCatalogForm({ ...catalogForm, name: e.target.value })}
                        className="w-full bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#EA580C] focus:bg-white"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-[#333333] mb-1.5">Categoría</label>
                        <div className="relative">
                          <select
                            value={catalogForm.category}
                            onChange={(e) => setCatalogForm({ ...catalogForm, category: e.target.value })}
                            className="w-full appearance-none bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl pl-3.5 pr-9 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#EA580C] focus:bg-white"
                          >
                            <option value="Software">Software</option>
                            <option value="Desarrollo Web">Desarrollo Web</option>
                            <option value="Hosting / Cloud">Hosting / Cloud</option>
                            <option value="Soporte">Soporte</option>
                          </select>
                          <svg className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#666666]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#333333] mb-1.5">Plan Base</label>
                        <div className="relative">
                          <select
                            value={catalogForm.defaultPlan}
                            onChange={(e) => setCatalogForm({ ...catalogForm, defaultPlan: e.target.value })}
                            className="w-full appearance-none bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl pl-3.5 pr-9 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#EA580C] focus:bg-white"
                          >
                            <option value="Mensual">Mensual</option>
                            <option value="Anual">Anual</option>
                            <option value="Único">Único</option>
                          </select>
                          <svg className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#666666]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#333333] mb-1.5">Precio Base (S/) *</label>
                      <input
                        type="number"
                        step="0.01"
                        required
                        placeholder="350.00"
                        value={catalogForm.defaultPriceSoles}
                        onChange={(e) => setCatalogForm({ ...catalogForm, defaultPriceSoles: e.target.value })}
                        className="w-full bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#EA580C] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#333333] mb-1.5">Descripción</label>
                      <textarea
                        rows={2}
                        placeholder="Detalles opcionales del servicio..."
                        value={catalogForm.description}
                        onChange={(e) => setCatalogForm({ ...catalogForm, description: e.target.value })}
                        className="w-full bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#EA580C] focus:bg-white"
                      />
                    </div>
                    <div className="flex justify-end gap-2.5 pt-3 border-t border-[#F0ECE4]">
                      <button
                        type="button"
                        onClick={() => setShowCatalogModal(false)}
                        className="px-4 py-2.5 bg-[#FBF9F6] hover:bg-[#F3EFE8] border border-[#E5E0D8] text-[#444444] text-xs font-medium rounded-xl cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        disabled={isSavingCatalog}
                        className="px-5 py-2.5 bg-[#111111] hover:bg-[#EA580C] text-white text-xs font-medium rounded-xl transition-colors cursor-pointer"
                      >
                        {isSavingCatalog ? 'Guardando...' : 'Guardar'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB: RENOVACIONES Y PAGOS */}
        {activeTab === 'renewals' && (
          <div className="space-y-6">
            <div className="bg-white border border-[#E5E0D8] rounded-2xl p-4 shadow-2xs">
              <h3 className="text-sm font-medium text-[#111111]">Control de Renovaciones</h3>
              <p className="text-xs text-[#666666]">
                Registra pagos manuales (Yape, Plin o transferencia) para renovar automáticamente la fecha del servicio.
              </p>
            </div>

            <div className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-2xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#F0ECE4] bg-[#FBF9F6] text-[11px] font-medium uppercase tracking-wider text-[#666666]">
                      <th className="py-3.5 px-4">Cliente</th>
                      <th className="py-3.5 px-4">Servicio</th>
                      <th className="py-3.5 px-4">Plan / Monto</th>
                      <th className="py-3.5 px-4">Próx. Renovación</th>
                      <th className="py-3.5 px-4">Estado</th>
                      <th className="py-3.5 px-4 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0ECE4] text-xs">
                    {portalServices.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="py-10 text-center text-[#888888]">
                          No hay servicios registrados para renovar.
                        </td>
                      </tr>
                    ) : (
                      portalServices.map((svc) => {
                        const cl = portalClients.find((c) => c.id === svc.clientId);
                        return (
                          <tr key={svc.id} className="hover:bg-[#FBF9F6]/60">
                            <td className="py-3.5 px-4">
                              <div className="font-medium text-[#111111]">{cl?.name || 'Cliente'}</div>
                              <div className="text-[11px] text-[#666666]">{cl?.email}</div>
                            </td>
                            <td className="py-3.5 px-4 font-medium text-[#111111]">{svc.serviceName}</td>
                            <td className="py-3.5 px-4 text-[#444444]">
                              {svc.planType} · S/ {(svc.amountCents / 100).toFixed(2)}
                            </td>
                            <td className="py-3.5 px-4 text-[#444444]">
                              {svc.nextRenewalDate ? new Date(svc.nextRenewalDate).toLocaleDateString('es-PE', { timeZone: 'America/Lima' }) : '—'}
                            </td>
                            <td className="py-3.5 px-4">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium ${
                                  svc.status === 'active'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : 'bg-amber-50 text-amber-700'
                                }`}
                              >
                                {svc.status === 'active' ? 'Activo' : svc.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right space-x-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setPaymentModalService(svc);
                                  setPaymentForm({
                                    amountSoles: (svc.amountCents / 100).toFixed(2),
                                    reference: 'Yape / Transferencia',
                                  });
                                }}
                                className="px-3 py-1.5 bg-[#111111] hover:bg-[#EA580C] text-white text-[11px] font-medium rounded-lg transition-colors cursor-pointer"
                              >
                                Registrar Pago
                              </button>
                              <button
                                type="button"
                                onClick={async () => {
                                  const nextStatus = svc.status === 'active' ? 'suspended' : 'active';
                                  await fetch('/api/admin/portal', {
                                    method: 'PATCH',
                                    headers: {
                                      'Content-Type': 'application/json',
                                      Authorization: `Bearer ${token}`,
                                    },
                                    body: JSON.stringify({ serviceId: svc.id, status: nextStatus }),
                                  });
                                  await fetchDashboardData(token);
                                }}
                                className="text-[11px] font-medium text-[#666666] hover:text-[#111111] cursor-pointer"
                              >
                                {svc.status === 'active' ? 'Suspender' : 'Activar'}
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-2xs">
              <div className="px-4 py-3.5 border-b border-[#F0ECE4] bg-[#FBF9F6]">
                <h4 className="text-xs font-medium uppercase tracking-wider text-[#666666]">
                  Historial de Pagos ({portalPayments.length})
                </h4>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#F0ECE4] text-[11px] font-medium uppercase tracking-wider text-[#888888]">
                      <th className="py-3 px-4">Fecha</th>
                      <th className="py-3 px-4">Cliente</th>
                      <th className="py-3 px-4">Servicio</th>
                      <th className="py-3 px-4">Referencia</th>
                      <th className="py-3 px-4 text-right">Monto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0ECE4] text-xs">
                    {portalPayments.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="py-8 text-center text-[#888888]">
                          No hay pagos registrados aún.
                        </td>
                      </tr>
                    ) : (
                      portalPayments.map((pay) => {
                        const cl = portalClients.find((c) => c.id === pay.clientId);
                        const svc = portalServices.find((s) => s.id === pay.serviceId);
                        return (
                          <tr key={pay.id}>
                            <td className="py-3 px-4 text-[#444444]">{formatPeruDateTime(pay.paidAt)}</td>
                            <td className="py-3 px-4 font-medium text-[#111111]">{cl?.name || cl?.email || 'Cliente'}</td>
                            <td className="py-3 px-4 text-[#444444]">{svc?.serviceName || `Servicio #${pay.serviceId}`}</td>
                            <td className="py-3 px-4 text-[#666666]">{pay.culqiChargeId || '—'}</td>
                            <td className="py-3 px-4 text-right font-medium text-emerald-700">
                              S/ {(pay.amountCents / 100).toFixed(2)}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {paymentModalService && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/60 backdrop-blur-sm p-4">
                <div className="w-full max-w-md bg-white border border-[#E5E0D8] rounded-3xl p-6 shadow-2xl">
                  <div className="flex items-start justify-between pb-4 mb-5 border-b border-[#F0ECE4]">
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-widest text-[#EA580C] mb-1">
                        Renovación Manual
                      </span>
                      <h3 className="text-lg font-medium text-[#111111]">Registrar Pago</h3>
                      <p className="text-xs text-[#666666] mt-0.5">{paymentModalService.serviceName}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPaymentModalService(null)}
                      className="w-8 h-8 rounded-full bg-[#FBF9F6] border border-[#E5E0D8] text-[#666666] hover:text-[#111111] flex items-center justify-center text-sm font-medium cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setIsRegisteringPayment(true);
                      try {
                        const res = await fetch('/api/admin/portal', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                            Authorization: `Bearer ${token}`,
                          },
                          body: JSON.stringify({
                            action: 'register_payment',
                            serviceId: paymentModalService.id,
                            amountSoles: paymentForm.amountSoles,
                            reference: paymentForm.reference,
                          }),
                        });
                        if (res.ok) {
                          setPaymentModalService(null);
                          await fetchDashboardData(token);
                        }
                      } finally {
                        setIsRegisteringPayment(false);
                      }
                    }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-xs font-medium text-[#333333] mb-1.5">Monto Pagado (S/) *</label>
                        <input
                          type="number"
                          step="0.01"
                          required
                          value={paymentForm.amountSoles}
                          onChange={(e) => setPaymentForm({ ...paymentForm, amountSoles: e.target.value })}
                          className="w-full bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#EA580C] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-[#333333] mb-1.5">Nro. de Operación / Método</label>
                        <input
                          type="text"
                          placeholder="Ej. Yape #123456 o BCP"
                          value={paymentForm.reference}
                          onChange={(e) => setPaymentForm({ ...paymentForm, reference: e.target.value })}
                          className="w-full bg-[#FBF9F6] border border-[#E5E0D8] rounded-xl px-3.5 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#EA580C] focus:bg-white"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2.5 pt-3 border-t border-[#F0ECE4]">
                      <button
                        type="button"
                        onClick={() => setPaymentModalService(null)}
                        className="px-4 py-2.5 bg-[#FBF9F6] hover:bg-[#F3EFE8] border border-[#E5E0D8] text-[#444444] text-xs font-medium rounded-xl cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        disabled={isRegisteringPayment}
                        className="px-5 py-2.5 bg-[#111111] hover:bg-[#EA580C] text-white text-xs font-medium rounded-xl transition-colors cursor-pointer"
                      >
                        {isRegisteringPayment ? 'Registrando...' : 'Confirmar Pago'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 1: LIBRO DE RECLAMACIONES */}
        {activeTab === 'claims' && (
          <div className="space-y-4">
            {/* Filtros */}
            <div className="flex flex-col sm:flex-row gap-3 justify-between bg-white border border-slate-200 rounded-xl p-3.5 shadow-2xs">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por nombre, DNI/RUC, correo o N°..."
                className="w-full sm:max-w-xs bg-slate-50 border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-orange-500"
              />
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'all', label: 'Todos' },
                  { id: 'pending', label: 'Pendientes' },
                  { id: 'in_progress', label: 'En Proceso' },
                  { id: 'resolved', label: 'Atendidos' }
                ].map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setStatusFilter(st.id)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-medium cursor-pointer transition-colors ${
                      statusFilter === st.id
                        ? 'bg-orange-50 text-orange-600 border border-orange-200'
                        : 'bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredClaims.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500 shadow-2xs">
                No se encontraron reclamos ni quejas con los filtros actuales.
              </div>
            ) : (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500 uppercase font-medium">
                        <th className="py-3 px-4">Hoja N°</th>
                        <th className="py-3 px-4">Fecha Registro</th>
                        <th className="py-3 px-4">Fecha Respuesta</th>
                        <th className="py-3 px-4">Tipo</th>
                        <th className="py-3 px-4">Consumidor</th>
                        <th className="py-3 px-4">Documento</th>
                        <th className="py-3 px-4">Estado</th>
                        <th className="py-3 px-4 text-right">Acción</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {filteredClaims.map((claim) => (
                        <tr key={claim.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 px-4 font-medium text-orange-600">
                            LR-{String(claim.id).padStart(5, '0')}
                          </td>
                          <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                            {formatDate(claim.createdAt)}
                          </td>
                          <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                            {claim.providerResponseDate ? (
                              <span className="font-medium text-slate-800">
                                {formatDate(claim.providerResponseDate)}
                              </span>
                            ) : (
                              <span className="text-slate-400 text-[11px]">—</span>
                            )}
                          </td>
                          <td className="py-3 px-4">
                            <span className="uppercase font-medium text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                              {claim.claimType}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-medium text-slate-900">{claim.fullName}</div>
                            <div className="text-[11px] text-slate-500">{claim.email}</div>
                          </td>
                          <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                            {claim.documentType}: {claim.documentNumber}
                          </td>
                          <td className="py-3 px-4">{getStatusBadge(claim.status)}</td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => openClaimModal(claim)}
                              className={`px-3.5 py-1.5 rounded-lg font-medium text-[11px] transition-colors cursor-pointer shadow-2xs ${
                                claim.status === 'resolved'
                                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300'
                                  : 'bg-orange-50 hover:bg-orange-100 text-orange-600 border border-orange-200'
                              }`}
                            >
                              {claim.status === 'resolved' ? 'Ver Expediente' : 'Responder'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SOLICITUDES DE CONTACTO */}
        {activeTab === 'contacts' && (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
            {contacts.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Aún no hay solicitudes de contacto registradas.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500 uppercase font-medium">
                      <th className="py-3 px-4">Fecha</th>
                      <th className="py-3 px-4">Cliente / Empresa</th>
                      <th className="py-3 px-4">Contacto</th>
                      <th className="py-3 px-4">Detalle de la Consulta</th>
                      <th className="py-3 px-4 text-right">Respuesta Rápida</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {contacts.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3 px-4 text-slate-500 whitespace-nowrap align-top">
                          {formatDate(c.createdAt)}
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-900 align-top">{c.name}</td>
                        <td className="py-3 px-4 align-top">
                          <div className="text-slate-800 font-medium">{c.email}</div>
                          <div className="text-slate-500 text-[11px]">{c.phone || '-'}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-700 max-w-md whitespace-pre-wrap align-top">
                          {c.message}
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap align-top space-x-2">
                          {c.phone && (
                            <a
                              href={`https://wa.me/51${c.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hola ${c.name}, te saludamos de AlphaSoft Innovation respecto a tu solicitud de contacto.`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-medium text-[11px]"
                            >
                              WhatsApp
                            </a>
                          )}
                          <a
                            href={`mailto:${c.email}?subject=${encodeURIComponent('Respuesta a tu consulta — AlphaSoft Innovation')}`}
                            className="inline-block px-2.5 py-1 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 font-medium text-[11px]"
                          >
                            Correo
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: AUDITORÍAS WEB */}
        {activeTab === 'scans' && (
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
            {scans.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-500">
                Aún no hay auditorías web registradas.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-[11px] text-slate-500 uppercase font-medium">
                      <th className="py-3 px-4">Fecha</th>
                      <th className="py-3 px-4">URL Analizada</th>
                      <th className="py-3 px-4">Puntaje</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {scans.map((s) => (
                      <tr key={s.id} className="hover:bg-slate-50/80">
                        <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                          {formatDate(s.createdAt)}
                        </td>
                        <td className="py-3 px-4 text-slate-900 font-medium">{s.url}</td>
                        <td className="py-3 px-4">
                          <span className="font-medium text-orange-600">{s.score || '-'} / 100</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* MODAL EJECUTIVO DE DETALLE Y RESPUESTA DE HOJA DE RECLAMACIÓN (TEMA CLARO) */}
        {selectedClaim && (
          <div
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedClaim(null);
            }}
          >
            <div className="bg-white border border-slate-200 rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
              {/* Cabecera fija del modal */}
              <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-slate-50 border-b border-slate-200 shrink-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-orange-50 text-orange-600 border border-orange-200">
                    LR-{String(selectedClaim.id).padStart(5, '0')}
                  </span>
                  <span className="uppercase text-[10px] font-medium tracking-wider px-2.5 py-1 rounded-lg bg-slate-200/70 text-slate-700 border border-slate-300">
                    {selectedClaim.claimType}
                  </span>
                  {getStatusBadge(selectedClaim.status)}
                  <span className="text-[11px] text-slate-500 hidden sm:inline ml-1">
                    • Registrado: {formatDate(selectedClaim.createdAt)}
                    {selectedClaim.providerResponseDate && (
                      <span className="text-emerald-700 font-medium ml-2">
                        • Respuesta: {formatDate(selectedClaim.providerResponseDate)}
                      </span>
                    )}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => printClaimPdf(selectedClaim)}
                    className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-medium text-xs shadow-2xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                    title="Imprimir o Guardar como PDF"
                  >
                    <svg className="w-3.5 h-3.5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    <span>Imprimir / PDF</span>
                  </button>

                  <button
                    onClick={() => setSelectedClaim(null)}
                    aria-label="Cerrar modal"
                    className="w-8 h-8 rounded-lg bg-white hover:bg-slate-100 text-slate-500 hover:text-slate-900 border border-slate-200 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Cuerpo del modal en 2 columnas en Desktop */}
              <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-5 text-xs bg-white">
                {/* Columna Izquierda (7 cols): Expediente de la Hoja de Reclamación */}
                <div className="lg:col-span-7 space-y-4">
                  {/* 1. Identificación del Consumidor */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-3">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                        1. Datos del Consumidor
                      </span>
                      <span className="text-[11px] font-medium text-slate-700 bg-white px-2.5 py-0.5 rounded border border-slate-200">
                        {selectedClaim.documentType}: {selectedClaim.documentNumber}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <span className="text-[10px] font-medium text-slate-500 block">Nombre o Razón Social</span>
                        <span className="text-sm font-medium text-slate-900">{selectedClaim.fullName}</span>
                      </div>
                      <div>
                        <span className="text-[10px] font-medium text-slate-500 block">Correo Electrónico</span>
                        <a href={`mailto:${selectedClaim.email}`} className="text-orange-600 hover:underline font-medium break-all">
                          {selectedClaim.email}
                        </a>
                      </div>
                      <div>
                        <span className="text-[10px] font-medium text-slate-500 block">Teléfono</span>
                        <span className="text-slate-800 font-medium">{selectedClaim.phone || 'No especificado'}</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-[10px] font-medium text-slate-500 block">Domicilio</span>
                        <span className="text-slate-700">{selectedClaim.address}</span>
                      </div>
                    </div>
                  </div>

                  {/* 2. Bien Contratado */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5 mb-3">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                        2. Bien Contratado ({selectedClaim.goodsType})
                      </span>
                      <span className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-md">
                        Monto: {selectedClaim.claimedAmount ? `S/ ${selectedClaim.claimedAmount}` : 'No especificado'}
                      </span>
                    </div>
                    <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">
                      {selectedClaim.goodsDescription}
                    </p>
                  </div>

                  {/* 3. Detalle y Pedido */}
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3.5">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                        3. Fundamento del Reclamo
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Incidente: <strong className="text-slate-800">{formatPeruDateTime(selectedClaim.incidentDate)}</strong>
                      </span>
                    </div>

                    <div className="pl-3 border-l-2 border-orange-500">
                      <span className="text-[10px] font-medium uppercase tracking-wider text-orange-600 block mb-1">
                        Detalle de los Hechos
                      </span>
                      <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">
                        {selectedClaim.details}
                      </p>
                    </div>

                    <div className="pl-3 border-l-2 border-amber-500 pt-1">
                      <span className="text-[10px] font-medium uppercase tracking-wider text-amber-700 block mb-1">
                        Pedido Concreto del Consumidor
                      </span>
                      <p className="text-slate-800 leading-relaxed whitespace-pre-wrap">
                        {selectedClaim.request}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Columna Derecha (5 cols): 4. Respuesta de la Empresa */}
                <div className="lg:col-span-5 flex flex-col">
                  {selectedClaim.status === 'resolved' ? (
                    /* Vista de Expediente Atendido */
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between h-full space-y-4">
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 gap-2">
                          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-600 truncate">
                            4. Respuesta de la Empresa
                          </span>
                          {selectedClaim.providerResponseDate && (
                            <span className="text-[10px] font-medium text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200 shrink-0 whitespace-nowrap">
                              {formatDate(selectedClaim.providerResponseDate)}
                            </span>
                          )}
                        </div>

                        <div>
                          <span className="text-[10px] font-medium text-slate-500 block mb-1">Estado</span>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            Atendido / Resuelto
                          </div>
                        </div>

                        <div>
                          <span className="text-[10px] font-medium text-slate-500 block mb-1">Detalle de la Respuesta</span>
                          <div className="w-full bg-white border border-slate-200 rounded-lg p-3.5 text-xs text-slate-900 leading-relaxed whitespace-pre-wrap min-h-[140px]">
                            {selectedClaim.providerResponse || 'Sin observaciones registradas.'}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-200">
                        <button
                          type="button"
                          onClick={() => printClaimPdf(selectedClaim)}
                          className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 shadow-2xs"
                        >
                          <svg className="w-3.5 h-3.5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                          </svg>
                          Imprimir / PDF
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedClaim(null)}
                          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
                        >
                          Cerrar
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Formulario para Expedientes Pendientes */
                    <form
                      onSubmit={handleSaveClaimResponse}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-col justify-between h-full space-y-4"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                          <span className="text-[11px] font-medium uppercase tracking-wider text-slate-600">
                            4. Respuesta de la Empresa
                          </span>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-slate-700 mb-1.5">
                            Estado
                          </label>
                          <select
                            value={responseStatus}
                            onChange={(e) => setResponseStatus(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-lg pl-3.5 pr-10 py-2.5 text-xs text-slate-900 font-medium focus:outline-none focus:border-orange-500 cursor-pointer appearance-none transition-colors"
                            style={{
                              backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                              backgroundRepeat: 'no-repeat',
                              backgroundPosition: 'right 0.85rem center',
                              backgroundSize: '1.15em'
                            }}
                          >
                            <option value="pending">Pendiente de Atención</option>
                            <option value="in_progress">En Proceso de Revisión</option>
                            <option value="resolved">Atendido / Resuelto</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] font-medium text-slate-700 mb-1.5">
                            Detalle de la Respuesta
                          </label>
                          <textarea
                            rows="5"
                            value={responseText}
                            onChange={(e) => setResponseText(e.target.value)}
                            placeholder="Redacta la respuesta oficial para el consumidor..."
                            className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-orange-500 resize-none leading-relaxed"
                          ></textarea>
                        </div>

                        <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-200 hover:border-orange-300 cursor-pointer transition-colors">
                          <input
                            type="checkbox"
                            checked={sendEmailToCustomer}
                            onChange={(e) => setSendEmailToCustomer(e.target.checked)}
                            className="mt-0.5 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                          />
                          <span className="text-[11px] text-slate-700 leading-snug">
                            Notificar por correo a <strong className="text-slate-900">{selectedClaim.email}</strong>
                            <span className="block text-[10px] text-slate-500 mt-0.5">
                              Con copia a legal@ y rubenesteban@
                            </span>
                          </span>
                        </label>

                        {saveMessage && (
                          <div
                            className={`p-2.5 rounded-lg text-[11px] text-center font-medium ${
                              saveMessage.type === 'success'
                                ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                                : 'bg-red-50 border border-red-200 text-red-600'
                            }`}
                          >
                            {saveMessage.text}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-200">
                        <button
                          type="button"
                          onClick={() => setSelectedClaim(null)}
                          className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-medium transition-colors cursor-pointer"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          disabled={isSavingClaim}
                          className="flex-1 sm:flex-none px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 hover:from-amber-400 hover:to-red-500 text-white text-xs font-medium shadow-md shadow-orange-500/20 transition-all cursor-pointer"
                        >
                          {isSavingClaim ? 'Procesando...' : 'Guardar y Notificar'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
