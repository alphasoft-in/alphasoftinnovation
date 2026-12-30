const comparisons = [
  {
    aspect: 'Propiedad del Código',
    custom: '100% tuyo, sin ataduras ni alquileres perpetuos.',
    template: 'Dependes de la plataforma o suscripción mensual.',
  },
  {
    aspect: 'Velocidad y Rendimiento',
    custom: 'Arquitectura ligera, carga en milisegundos.',
    template: 'Sobrecargado de plugins y scripts innecesarios.',
  },
  {
    aspect: 'Adaptación a Procesos',
    custom: 'El software se adapta exactamente a tu operación.',
    template: 'Tu empresa debe adaptarse a las reglas del CMS.',
  },
  {
    aspect: 'Seguridad y Escalabilidad',
    custom: 'Código limpio, auditoría y cero vulnerabilidades comunes.',
    template: 'Blanco frecuente de ataques a plugins genéricos.',
  },
];

export default function CustomVsCms() {
  return (
    <section className="bg-[#F7F6F2] text-[#111113] py-16 md:py-24 border-b border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 mb-14 border-b border-[#E4E4E7]">
          <div className="lg:col-span-8">
            <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C2410C] mb-3">
              01 / Ingeniería vs Plantillas
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#111113]">
              ¿Por qué elegir software a medida?
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              Las plantillas sirven para empezar rápido, pero frenan el crecimiento cuando tu operación exige control real.
            </p>
          </div>
        </div>

        {/* Comparison Table */}
        
    param($m)
    $tag = $m.Value
    $tag = $tag -replace "\s*initial=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*whileInView=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*viewport=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*transition=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "<motion\.div", "<div"
    return $tag
  
          <div className="grid grid-cols-1 md:grid-cols-12 bg-[#0E0E11] text-white text-xs font-semibold tracking-wider uppercase">
            <div className="md:col-span-4 px-6 py-4 border-b md:border-b-0 md:border-r border-[#27272A]">
              Criterio Técnico
            </div>
            <div className="md:col-span-4 px-6 py-4 border-b md:border-b-0 md:border-r border-[#27272A] text-[#C2410C]">
              AlphaSoft (A Medida)
            </div>
            <div className="md:col-span-4 px-6 py-4 text-zinc-400">
              Plantillas / CMS Genéricos
            </div>
          </div>

          <div className="divide-y divide-[#E4E4E7]">
            {comparisons.map((row) => (
              <div key={row.aspect} className="grid grid-cols-1 md:grid-cols-12 text-sm">
                <div className="md:col-span-4 px-6 py-5 font-semibold text-[#111113] bg-[#FAFAF9] md:border-r border-[#E4E4E7]">
                  {row.aspect}
                </div>
                <div className="md:col-span-4 px-6 py-5 text-[#111113] md:border-r border-[#E4E4E7] flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] mt-2 shrink-0" />
                  <span>{row.custom}</span>
                </div>
                <div className="md:col-span-4 px-6 py-5 text-[#71717A]">
                  {row.template}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
