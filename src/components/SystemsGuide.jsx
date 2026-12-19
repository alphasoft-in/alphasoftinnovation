import { motion } from 'framer-motion';

const systems = [
  {
    num: '01',
    code: 'ERP CORE',
    title: 'ERP Empresarial & Facturación SUNAT',
    desc: 'Gestión integral de ventas, compras, caja, bancos y emisión electrónica validada ante OSE/SUNAT en tiempo real.',
    features: ['Boletas, Facturas, Notas y Guías', 'Multisucursal y multicaja', 'Cuentas por cobrar y pagar', 'Sin límite de usuarios'],
    dark: false,
  },
  {
    num: '02',
    code: 'WMS / KARDEX',
    title: 'Control de Inventarios y Almacenes',
    desc: 'Trazabilidad exacta de entradas, salidas, transferencias entre sedes, lotes, series y stock mínimo con alertas.',
    features: ['Kardex valorizado', 'Transferencias entre sedes', 'Lectura de códigos de barra', 'Alertas de reposición'],
    dark: true,
  },
  {
    num: '03',
    code: 'CRM B2B',
    title: 'Gestión Comercial y Cotizaciones',
    desc: 'Embudo de ventas claro para tu equipo comercial: seguimiento de leads, cotizaciones en PDF y conversión a factura en un clic.',
    features: ['Pipeline visual de ventas', 'Cotizaciones con firma', 'Historial por cliente / RUC', 'Recordatorios automáticos'],
    dark: false,
  },
  {
    num: '04',
    code: 'OPERACIONES',
    title: 'Módulos Sectoriales a Medida',
    desc: 'Adaptamos o construimos módulos específicos para clínicas, logística, minería, agricultura o servicios corporativos.',
    features: ['Flujos 100% personalizados', 'Integración con hardware/POS', 'Reportes gerenciales', 'API REST documentada'],
    dark: false,
  },
];

export default function SystemsGuide() {
  return (
    <section className="bg-[#F7F6F2] text-[#111113] py-16 md:py-24 border-b border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 mb-14 border-b border-[#E4E4E7]">
          <div className="lg:col-span-8">
            <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#EA580C] mb-3">
              01 / Ecosistema de Sistemas
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#111113]">
              Sistemas empresariales listos para operar y escalar.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              Digitaliza tu operación de punta a punta con módulos integrados, sin cobros por usuario adicional.
            </p>
          </div>
        </div>

        {/* 2x2 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {systems.map((sys, idx) => (
            <motion.div
              key={sys.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`rounded-2xl p-7 sm:p-8 border flex flex-col justify-between ${
                sys.dark
                  ? 'bg-[#0E0E11] text-white border-[#27272A]'
                  : 'bg-white text-[#111113] border-[#E4E4E7]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-semibold text-[#EA580C]">{sys.num}</span>
                  <span
                    className={`text-[11px] font-mono font-medium px-2.5 py-1 rounded-md ${
                      sys.dark
                        ? 'bg-[#18181B] text-zinc-400 border border-[#27272A]'
                        : 'bg-[#F4F4F5] text-[#52525B]'
                    }`}
                  >
                    {sys.code}
                  </span>
                </div>
                <h2 className={`text-2xl font-bold tracking-tight mb-2.5 ${sys.dark ? 'text-white' : 'text-[#111113]'}`}>
                  {sys.title}
                </h2>
                <p className={`text-sm leading-relaxed mb-6 ${sys.dark ? 'text-zinc-400' : 'text-[#52525B]'}`}>
                  {sys.desc}
                </p>
              </div>

              <div className={`pt-5 border-t ${sys.dark ? 'border-[#27272A]' : 'border-[#E4E4E7]'}`}>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {sys.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0" />
                      <span className={sys.dark ? 'text-zinc-300' : 'text-[#27272A]'}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Dark CTA */}
        <div className="bg-[#0E0E11] text-white rounded-2xl border border-[#27272A] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1.5">
              Solicita una demostración en vivo de nuestro ERP
            </h3>
            <p className="text-sm text-zinc-400">
              Te mostramos el sistema funcionando con facturación SUNAT, inventarios y reportes en 20 minutos.
            </p>
          </div>
          <a
            href={`https://wa.me/51959464155?text=${encodeURIComponent('Hola AlphaSoft, quiero agendar una demo en vivo del sistema ERP.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold rounded-lg transition-colors shrink-0 cursor-pointer"
          >
            <span>Agendar Demo</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
