import { useState, useEffect } from 'react';
import { Lock, CreditCard, RefreshCw, CheckCircle2, LogOut, Calendar, ShieldCheck } from 'lucide-react';

export default function ClientPortal() {
  const [loading, setLoading] = useState(true);
  const [client, setClient] = useState(null);
  const [services, setServices] = useState([]);
  const [payments, setPayments] = useState([]);

  // Login OTP state
  const [email, setEmail] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [code, setCode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [payMessage, setPayMessage] = useState('');

  const culqiPublicKey = import.meta.env.PUBLIC_CULQI_PUBLIC_KEY;

  const fetchPortalData = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/portal/services');
      if (res.ok) {
        const data = await res.json();
        setClient(data.client);
        setServices(data.services || []);
        setPayments(data.payments || []);
      } else {
        setClient(null);
      }
    } catch {
      setClient(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortalData();
  }, []);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/portal/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send_otp', email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'No se pudo enviar el código.');
      } else {
        setOtpSent(true);
      }
    } catch {
      setAuthError('Error de conexión.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/portal/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify_otp', email, code }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Código incorrecto.');
      } else {
        await fetchPortalData();
      }
    } catch {
      setAuthError('Error de verificación.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/portal/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'logout' }),
    });
    setClient(null);
    setOtpSent(false);
    setCode('');
  };

  const toggleAutoRenew = async (serviceId, currentVal) => {
    const res = await fetch('/api/portal/services', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ serviceId, autoRenew: !currentVal }),
    });
    if (res.ok) {
      setServices((prev) =>
        prev.map((s) => (s.id === serviceId ? { ...s, autoRenew: !currentVal } : s))
      );
    }
  };

  const handlePayWithCulqi = (service) => {
    setPayMessage('');
    if (!culqiPublicKey) {
      setPayMessage('Pasarela Culqi lista. Configura PUBLIC_CULQI_PUBLIC_KEY y CULQI_SECRET_KEY en tus variables de entorno para activar cobros reales.');
      return;
    }

    const openCheckout = () => {
      window.Culqi.publicKey = culqiPublicKey;
      window.Culqi.settings({
        title: 'AlphaSoft Innovation',
        currency: service.currency || 'PEN',
        amount: service.amountCents,
      });
      window.culqi = async () => {
        if (window.Culqi.token) {
          const token = window.Culqi.token.id;
          const res = await fetch('/api/portal/pay', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ serviceId: service.id, token }),
          });
          const data = await res.json();
          if (res.ok) {
            setPayMessage(`Pago confirmado para ${service.serviceName}. Próxima renovación actualizada.`);
            await fetchPortalData();
          } else {
            setPayMessage(data.error || 'No se pudo procesar el pago.');
          }
        }
      };
      window.Culqi.open();
    };

    if (window.Culqi) {
      openCheckout();
    } else {
      const script = document.createElement('script');
      script.src = 'https://checkout.culqi.com/js/v4';
      script.onload = openCheckout;
      document.body.appendChild(script);
    }
  };

  const formatAmount = (cents, currency = 'PEN') => {
    const symbol = currency === 'USD' ? '$' : 'S/';
    return `${symbol} ${(Number(cents || 0) / 100).toFixed(2)}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7F6F2] text-[#111113]">
        <header className="bg-white border-b border-[#E4E4E7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#E4E4E7] animate-pulse" />
              <div className="h-4 w-32 rounded bg-[#E4E4E7] animate-pulse" />
            </div>
            <div className="h-8 w-28 rounded-lg bg-[#F4F4F5] border border-[#E4E4E7] animate-pulse" />
          </div>
        </header>

        <section className="py-10 md:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pb-6 mb-8 border-b border-[#E4E4E7]">
              <div className="h-7 w-48 rounded-lg bg-[#E4E4E7] animate-pulse mb-2" />
              <div className="h-4 w-64 rounded bg-[#E4E4E7]/70 animate-pulse" />
            </div>

            <div className="h-5 w-56 rounded bg-[#E4E4E7] animate-pulse mb-4" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white border border-[#E4E4E7] rounded-2xl p-6 space-y-4">
                  <div className="flex justify-between">
                    <div className="h-6 w-24 rounded-md bg-[#F4F4F5] animate-pulse" />
                    <div className="h-6 w-16 rounded-md bg-[#F4F4F5] animate-pulse" />
                  </div>
                  <div className="h-6 w-3/4 rounded bg-[#E4E4E7] animate-pulse" />
                  <div className="h-8 w-1/3 rounded bg-[#E4E4E7] animate-pulse" />
                  <div className="pt-4 border-t border-[#E4E4E7] flex justify-between items-center">
                    <div className="h-4 w-36 rounded bg-[#F4F4F5] animate-pulse" />
                    <div className="h-9 w-28 rounded-lg bg-[#E4E4E7] animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="min-h-screen bg-[#F7F6F2] text-[#111113] flex flex-col">
        {/* Minimal Portal Top Bar */}
        <header className="border-b border-[#E4E4E7] bg-[#F7F6F2]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <img src="/icons/logo-80.png" alt="AlphaSoft Logo" width="32" height="32" className="w-8 h-8 object-contain" />
              <span className="font-bold text-sm tracking-tight text-[#111113]">
                ALPHA<span className="text-[#EA580C]">SOFT</span>
              </span>
            </a>
            <a href="/" className="text-xs font-medium text-[#52525B] hover:text-[#111113] transition-colors">
              ← Volver al sitio
            </a>
          </div>
        </header>

        <section className="flex-1 flex items-center py-12 md:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left 6 Cols: Editorial Context */}
            <div className="lg:col-span-6">
              <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C2410C] mb-3">
                01 / Portal de Clientes
              </span>
              <h1 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-[-0.03em] leading-[1.12] text-[#111113] mb-3.5">
                Gestiona tus servicios y renovaciones en un solo lugar.
              </h1>
              <p className="text-sm text-[#52525B] leading-relaxed mb-7">
                Consulta el estado de tus sistemas contratados, revisa tus próximas fechas de renovación y activa el pago automático de forma segura.
              </p>

              <div className="space-y-3.5 pt-6 border-t border-[#E4E4E7]">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#111113]">
                  <ShieldCheck className="w-4 h-4 text-[#C2410C] shrink-0" />
                  <span>Acceso seguro con código de verificación de un solo uso</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#111113]">
                  <CreditCard className="w-4 h-4 text-[#C2410C] shrink-0" />
                  <span>Pagos con tarjeta o Yape procesados con Culqi</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#111113]">
                  <RefreshCw className="w-4 h-4 text-[#C2410C] shrink-0" />
                  <span>Control total para activar o pausar tu renovación automática</span>
                </div>
              </div>
            </div>

            {/* Right 6 Cols: Login Card */}
            <div className="lg:col-span-6">
              <div className="bg-white border border-[#E4E4E7] rounded-2xl p-7 sm:p-8 max-w-md lg:ml-auto w-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-[#F7F6F2] border border-[#E4E4E7] flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4 text-[#C2410C]" strokeWidth={1.8} />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-[#111113]">Iniciar Sesión</h2>
                    <p className="text-xs text-[#52525B]">Ingresa con tu correo corporativo</p>
                  </div>
                </div>

                {authError && (
                  <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs">
                    {authError}
                  </div>
                )}

                {!otpSent ? (
                  <form onSubmit={handleSendOtp} className="space-y-4">
                    <div>
                      <label htmlFor="portal-email" className="block text-xs font-medium text-[#52525B] mb-1.5">
                        Correo Electrónico
                      </label>
                      <input
                        id="portal-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tu@empresa.com"
                        className="w-full bg-[#FAFAF9] border border-[#D4D4D8] rounded-xl px-3.5 py-2.5 text-sm text-[#111113] focus:outline-none focus:border-[#EA580C]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full py-3 bg-[#111113] hover:bg-[#EA580C] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                    >
                      {authLoading ? 'Enviando código...' : 'Enviar código de acceso'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    <div>
                      <label htmlFor="portal-code" className="block text-xs font-medium text-[#52525B] mb-1.5">
                        Código de 6 dígitos enviado a {email}
                      </label>
                      <input
                        id="portal-code"
                        type="text"
                        required
                        maxLength={6}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="123456"
                        className="w-full bg-[#FAFAF9] border border-[#D4D4D8] rounded-xl px-3.5 py-2.5 text-center text-lg font-medium tracking-[0.25em] text-[#111113] focus:outline-none focus:border-[#EA580C]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full py-3 bg-[#111113] hover:bg-[#EA580C] text-white text-sm font-medium rounded-xl transition-colors cursor-pointer"
                    >
                      {authLoading ? 'Verificando...' : 'Ingresar al Portal'}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setOtpSent(false); setCode(''); setAuthError(''); }}
                      className="w-full text-xs text-[#52525B] hover:text-[#111113] py-1 cursor-pointer"
                    >
                      Cambiar correo electrónico
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#111113]">
      {/* Exclusive Portal Top Bar (No public navigation) */}
      <header className="bg-white border-b border-[#E4E4E7] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/icons/logo-80.png" alt="AlphaSoft Logo" width="32" height="32" className="w-8 h-8 object-contain" />
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm tracking-tight text-[#111113]">
                ALPHA<span className="text-[#EA580C]">SOFT</span>
              </span>
              <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F7F6F2] border border-[#E4E4E7] text-[#52525B]">
                Portal Clientes
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FAFAF9] hover:bg-[#F4F4F5] border border-[#D4D4D8] rounded-lg text-xs font-medium text-[#111113] cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </header>

      <section className="py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Client Greeting */}
          <div className="pb-6 mb-8 border-b border-[#E4E4E7]">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111113]">
              Hola, {client.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#52525B] mt-0.5">
              {client.email} {client.ruc ? `· RUC: ${client.ruc}` : ''}
            </p>
          </div>

        {payMessage && (
          <div className="mb-6 p-4 rounded-xl bg-white border border-[#E4E4E7] flex items-center gap-3 text-xs sm:text-sm text-[#111113]">
            <ShieldCheck className="w-5 h-5 text-[#C2410C] shrink-0" />
            <span>{payMessage}</span>
          </div>
        )}

        {/* Services Grid */}
        <div className="mb-12">
          <h2 className="text-base font-bold text-[#111113] mb-4">Servicios Contratados &amp; Renovaciones</h2>
          {services.length === 0 ? (
            <div className="bg-white border border-[#E4E4E7] rounded-2xl p-8 text-center text-sm text-[#52525B]">
              Aún no tienes servicios activos registrados en tu cuenta.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {services.map((srv) => (
                <div key={srv.id} className="bg-white border border-[#E4E4E7] rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#F7F6F2] border border-[#E4E4E7] text-[#52525B]">
                        Plan {srv.planType}
                      </span>
                      <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-md ${
                        srv.status === 'active'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-orange-50 text-[#C2410C] border border-orange-200'
                      }`}>
                        {srv.status === 'active' ? 'Activo' : 'Por Renovar'}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#111113] mb-1">{srv.serviceName}</h3>
                    <div className="text-2xl font-bold text-[#111113] mb-4">
                      {formatAmount(srv.amountCents, srv.currency)}
                      <span className="text-xs font-normal text-[#52525B] ml-1">/ {srv.planType.toLowerCase()}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-[#52525B] mb-5">
                      <Calendar className="w-4 h-4 text-[#C2410C]" />
                      <span>
                        Próxima renovación:{' '}
                        <strong className="text-[#111113]">
                          {new Date(srv.nextRenewalDate).toLocaleDateString('es-PE')}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E4E4E7] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleAutoRenew(srv.id, srv.autoRenew)}
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#111113] cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${srv.autoRenew ? 'text-emerald-600' : 'text-[#71717A]'}`} />
                      <span>Pago automático: <strong>{srv.autoRenew ? 'Activado' : 'Desactivado'}</strong></span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePayWithCulqi(srv)}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#111113] hover:bg-[#EA580C] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Pagar ahora</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Payment History */}
        <div>
          <h2 className="text-base font-bold text-[#111113] mb-4">Historial de Pagos</h2>
          <div className="bg-white border border-[#E4E4E7] rounded-2xl overflow-hidden">
            {payments.length === 0 ? (
              <div className="p-6 text-center text-xs sm:text-sm text-[#52525B]">
                No hay pagos registrados aún.
              </div>
            ) : (
              <div className="divide-y divide-[#E4E4E7]">
                {payments.map((p) => (
                  <div key={p.id} className="px-6 py-4 flex items-center justify-between text-xs sm:text-sm">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <div>
                        <div className="font-semibold text-[#111113]">
                          {formatAmount(p.amountCents, p.currency)}
                        </div>
                        <div className="text-[11px] text-[#52525B]">
                          {new Date(p.paidAt).toLocaleDateString('es-PE')} {p.culqiChargeId ? `· Ref: ${p.culqiChargeId}` : ''}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Pagado
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>
      </section>
    </div>
  );
}
