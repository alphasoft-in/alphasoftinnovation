const deliverables = [
  {
    num: '01',
    title: 'Propiedad total del sistema',
    desc: 'Sin cobros mensuales por usuario ni ataduras a licencias externas. El sistema y su base de datos son tuyos.',
  },
  {
    num: '02',
    title: 'Conectado a SUNAT y tus APIs',
    desc: 'Facturación electrónica, pasarelas de pago, WhatsApp y sincronización con tus herramientas actuales.',
  },
  {
    num: '03',
    title: 'Control por sedes y roles',
    desc: 'Permisos granulares por área, auditoría de movimientos y operación en tiempo real desde cualquier lugar.',
  },
  {
    num: '04',
    title: 'Soporte técnico directo',
    desc: 'Atención sin intermediarios ni tickets eternos, directamente con el equipo que construyó tu plataforma.',
  },
];

export default function ErpSection() {
  return (
    <section className="bg-[#0E0E11] text-white py-14 md:py-20 border-b border-[#27272A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left 5 Cols: Direct Value Prop */}
          <div className="lg:col-span-5">
            <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-orange-400 mb-3">
              02 / Sistemas Empresariales
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.1] text-white mb-5">
              Software que se adapta a tu empresa, no al revés.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8">
              Construimos sistemas de gestión, plataformas SaaS y herramientas internas a medida para que tu equipo opere con orden, sin depender de hojas de cálculo ni softwares enlatados.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="/sistemas"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <span>Ver Sistemas</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="/a-medida"
                className="inline-flex items-center px-5 py-3 bg-[#18181B] hover:bg-[#27272A] border border-[#27272A] text-zinc-200 text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                Software a Medida
              </a>
            </div>
          </div>

          {/* Right 7 Cols: 2x2 Concrete Deliverables Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {deliverables.map((item) => (
              <div
                key={item.num}
                className="bg-[#141418] border border-[#27272A] rounded-2xl p-6 flex flex-col justify-between"
              >
                <span className="text-xs font-semibold text-orange-400 mb-4 block">{item.num}</span>
                <div>
                  <h3 className="text-base font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
