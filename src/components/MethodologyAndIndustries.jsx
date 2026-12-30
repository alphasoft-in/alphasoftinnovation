const steps = [
  {
    num: '01',
    title: 'Levantamiento y Alcance',
    desc: 'Mapeamos tus procesos actuales, definimos los módulos prioritarios y cerramos un plan de trabajo con fechas exactas.',
    tag: 'Semana 1',
  },
  {
    num: '02',
    title: 'Prototipo y Flujos',
    desc: 'Validas las pantallas y la experiencia de uso antes de programar, asegurando que tu equipo entienda el sistema desde el día uno.',
    tag: 'Semana 2',
  },
  {
    num: '03',
    title: 'Construcción e Integración',
    desc: 'Programamos tu plataforma por módulos con acceso a un entorno de pruebas en vivo, conectada a SUNAT, pagos o tus APIs.',
    tag: 'Iterativo',
  },
  {
    num: '04',
    title: 'Lanzamiento y Soporte',
    desc: 'Publicamos en servidores seguros con respaldos automáticos, capacitamos a tu personal y te acompañamos en cada mejora.',
    tag: 'Producción',
  },
];

const industries = [
  {
    name: 'Comercio & Retail',
    icon: (
      <svg className="w-4 h-4 text-[#C2410C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6h13M10 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z" />
      </svg>
    ),
  },
  {
    name: 'Logística & Distribución',
    icon: (
      <svg className="w-4 h-4 text-[#C2410C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zm10 0a2 2 0 11-4 0 2 2 0 014 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1" />
      </svg>
    ),
  },
  {
    name: 'Clínicas & Salud',
    icon: (
      <svg className="w-4 h-4 text-[#C2410C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    name: 'Servicios Corporativos',
    icon: (
      <svg className="w-4 h-4 text-[#C2410C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    name: 'Educación & Academias',
    icon: (
      <svg className="w-4 h-4 text-[#C2410C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
      </svg>
    ),
  },
  {
    name: 'Manufactura & Almacenes',
    icon: (
      <svg className="w-4 h-4 text-[#C2410C] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
  },
];

export default function MethodologyAndIndustries() {
  return (
    <section className="bg-[#F7F6F2] text-[#111113] py-14 md:py-20 border-b border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C2410C] mb-3">
              01 / Proceso de Trabajo
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              De la idea a producción, con entregas cada semana.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              Trabajamos por etapas claras y medibles para que veas avances reales desde la primera semana, sin retrasos ni costos ocultos.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-16">
          {/* Card 01 - Wide */}
          <div
            className="md:col-span-7 bg-white border border-[#E4E4E7] rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover:border-[#111113]/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs font-semibold text-[#C2410C]">{steps[0].num}</span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#F4F4F5] text-[#52525B]">
                {steps[0].tag}
              </span>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111113] mb-2.5">
                {steps[0].title}
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed max-w-lg">
                {steps[0].desc}
              </p>
            </div>
          </div>

          {/* Card 02 */}
          <div
            className="md:col-span-5 bg-white border border-[#E4E4E7] rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover:border-[#111113]/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs font-semibold text-[#C2410C]">{steps[1].num}</span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#F4F4F5] text-[#52525B]">
                {steps[1].tag}
              </span>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111113] mb-2.5">
                {steps[1].title}
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed">
                {steps[1].desc}
              </p>
            </div>
          </div>

          {/* Card 03 */}
          <div
            className="md:col-span-5 bg-white border border-[#E4E4E7] rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover:border-[#111113]/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs font-semibold text-[#C2410C]">{steps[2].num}</span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#F4F4F5] text-[#52525B]">
                {steps[2].tag}
              </span>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111113] mb-2.5">
                {steps[2].title}
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed">
                {steps[2].desc}
              </p>
            </div>
          </div>

          {/* Card 04 - Wide */}
          <div
            className="md:col-span-7 bg-white border border-[#E4E4E7] rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover:border-[#111113]/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs font-semibold text-[#C2410C]">{steps[3].num}</span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#F4F4F5] text-[#52525B]">
                {steps[3].tag}
              </span>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111113] mb-2.5">
                {steps[3].title}
              </h3>
              <p className="text-sm text-[#52525B] leading-relaxed max-w-lg">
                {steps[3].desc}
              </p>
            </div>
          </div>
        </div>

        {/* Industries Index Strip */}
        <div className="pt-8 border-t border-[#E4E4E7]">
          <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[#52525B] mb-4">
            Sectores que impulsamos
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {industries.map((ind) => (
              <div
                key={ind.name}
                className="px-3.5 py-3 rounded-xl bg-white border border-[#E4E4E7] text-xs font-medium text-[#111113] flex items-center gap-2.5"
              >
                {ind.icon}
                <span>{ind.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
