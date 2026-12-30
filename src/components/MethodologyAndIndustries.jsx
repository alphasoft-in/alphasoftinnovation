const steps = [
  {
    num: '01',
    title: 'Diagnóstico y Arquitectura',
    desc: 'Analizamos tus cuellos de botella operativos y definimos una arquitectura de software limpia antes de escribir una sola línea de código.',
    tag: 'Semana 1',
  },
  {
    num: '02',
    title: 'Diseño de Producto & UX',
    desc: 'Prototipamos flujos claros para que tu equipo adopte el sistema desde el primer día, sin curvas de aprendizaje innecesarias.',
    tag: 'Semana 2',
  },
  {
    num: '03',
    title: 'Desarrollo por Sprints',
    desc: 'Entregas semanales verificables con código propietario, pruebas automatizadas y conexión directa a tus bases de datos o SUNAT.',
    tag: 'Iterativo',
  },
  {
    num: '04',
    title: 'Despliegue y Evolución',
    desc: 'Puesta en marcha en servidores cloud de alta disponibilidad, capacitación al personal y soporte técnico continuo.',
    tag: 'Producción',
  },
];

const industries = [
  'Comercio & Retail',
  'Logística & Distribución',
  'Clínicas & Salud',
  'Servicios Corporativos',
  'Educación & Academias',
  'Manufactura & Almacenes',
];

export default function MethodologyAndIndustries() {
  return (
    <section className="bg-[#F7F6F2] text-[#111113] py-20 md:py-28 border-b border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-7">
            <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C2410C] mb-3">
              01 / Cómo Trabajamos
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Ingeniería disciplinada, sin cajas negras.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              Cada proyecto sigue un proceso transparente con entregables concretos cada semana. Sin sorpresas ni dependencias ocultas.
            </p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-16">
          {/* Card 01 - Wide */}
          
    param($m)
    $tag = $m.Value
    $tag = $tag -replace "\s*initial=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*whileInView=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*viewport=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*transition=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "<motion\.div", "<div"
    return $tag
  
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

          {/* Card 02 - Dark Contrast */}
          
    param($m)
    $tag = $m.Value
    $tag = $tag -replace "\s*initial=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*whileInView=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*viewport=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*transition=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "<motion\.div", "<div"
    return $tag
  
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs font-semibold text-[#C2410C]">{steps[1].num}</span>
              <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#18181B] text-zinc-400 border border-[#27272A]">
                {steps[1].tag}
              </span>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2.5">
                {steps[1].title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {steps[1].desc}
              </p>
            </div>
          </div>

          {/* Card 03 */}
          
    param($m)
    $tag = $m.Value
    $tag = $tag -replace "\s*initial=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*whileInView=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*viewport=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*transition=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "<motion\.div", "<div"
    return $tag
  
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
          
    param($m)
    $tag = $m.Value
    $tag = $tag -replace "\s*initial=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*whileInView=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*viewport=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*transition=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "<motion\.div", "<div"
    return $tag
  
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
        <div className="pt-8 border-t border-[#E4E4E7] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[#52525B] shrink-0">
            Sectores que impulsamos
          </div>
          <div className="flex flex-wrap gap-2.5">
            {industries.map((ind) => (
              <span
                key={ind}
                className="px-3.5 py-1.5 rounded-lg bg-white border border-[#E4E4E7] text-xs font-medium text-[#111113]"
              >
                {ind}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
