import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative bg-[#F7F6F2] text-[#111113] pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[#E4E4E7] overflow-hidden">
      {/* Subtle architectural grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #E4E4E7 1px, transparent 1px), linear-gradient(to bottom, #E4E4E7 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Editorial Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#E4E4E7] text-[11px] font-medium tracking-[0.14em] uppercase text-[#52525B]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block w-2 h-2 rounded-full bg-[#EA580C]" />
            <span>Estudio de Ingeniería de Software · Lima, Perú</span>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <span>ERP &amp; Facturación SUNAT</span>
            <span>·</span>
            <span>Desarrollo a Medida</span>
          </div>
        </div>

        {/* Main Asymmetric 12-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Cols: Editorial Headline & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.035em] leading-[1.03] text-[#111113] mb-6">
              Software que ordena tu operación y escala{' '}
              <span className="text-[#EA580C]">sin fricciones.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#52525B] max-w-xl leading-relaxed mb-8">
              Diseñamos y construimos sistemas ERP, plataformas web y automatizaciones a medida para empresas en Perú que necesitan control real, velocidad y cero plantillas genéricas.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-12">
              <a
                href={`https://wa.me/51959464155?text=${encodeURIComponent('Hola AlphaSoft, me gustaría agendar un diagnóstico tecnológico para mi empresa.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#111113] hover:bg-[#EA580C] text-white text-sm font-semibold rounded-lg transition-colors duration-200 cursor-pointer"
              >
                <span>Agendar Diagnóstico</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              <a
                href="/servicios"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-white hover:bg-[#F4F4F5] text-[#111113] border border-[#D4D4D8] text-sm font-semibold rounded-lg transition-colors duration-200 cursor-pointer"
              >
                Explorar Servicios
              </a>
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#E4E4E7] max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111113]">+40</div>
                <div className="text-xs text-[#71717A] mt-0.5">Sistemas en producción</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111113]">99.9%</div>
                <div className="text-xs text-[#71717A] mt-0.5">Disponibilidad cloud</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111113]">100%</div>
                <div className="text-xs text-[#71717A] mt-0.5">Código propietario</div>
              </div>
            </div>
          </motion.div>

          {/* Right 5 Cols: Architectural System Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="bg-[#0E0E11] text-white rounded-2xl border border-[#27272A] p-6 sm:p-7 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.18)]">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#27272A]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-medium text-zinc-300 tracking-wide uppercase">
                    AlphaSoft Core · v4.2
                  </span>
                </div>
                <span className="text-[11px] font-mono text-zinc-500">PROD / PE</span>
              </div>

              {/* System Modules List */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#18181B] border border-[#27272A]">
                  <div>
                    <div className="text-xs font-semibold text-white">Facturación Electrónica</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">Validación OSE / SUNAT en tiempo real</div>
                  </div>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Activo
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#18181B] border border-[#27272A]">
                  <div>
                    <div className="text-xs font-semibold text-white">Control de Inventario &amp; Kardex</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">Multialmacén y trazabilidad por lote</div>
                  </div>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-orange-500/10 text-orange-400 border border-orange-500/20">
                    Sync
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#18181B] border border-[#27272A]">
                  <div>
                    <div className="text-xs font-semibold text-white">Portal Web &amp; Pasarela</div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">Arquitectura Astro + API REST</div>
                  </div>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-300 border border-zinc-700">
                    99ms
                  </span>
                </div>
              </div>

              {/* Bottom Bar */}
              <div className="flex items-center justify-between pt-4 border-t border-[#27272A] text-[11px] text-zinc-400">
                <span>Arquitectura modular escalable</span>
                <a href="/sistemas" className="text-white hover:text-[#EA580C] font-medium transition-colors">
                  Ver sistemas →
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
