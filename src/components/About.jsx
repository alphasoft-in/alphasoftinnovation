import { motion } from 'framer-motion';

const pillars = [
  {
    num: '01',
    name: 'Quiénes Somos',
    subtitle: 'Especialistas en Tecnología B2B',
    description:
      'Somos una empresa peruana privada especialista en diseño web, desarrollo de software, ciencia de datos y consultoría tecnológica. Nuestra agilidad nos permite ofrecer soluciones personalizadas, garantizando calidad e innovación en cada línea de código.',
    benefits: ['Equipo de 2 a 10 expertos', 'Metodologías ágiles', 'Enfoque 100% corporativo', 'Desarrollo local (Perú)'],
    dark: false,
  },
  {
    num: '02',
    name: 'Nuestra Misión',
    subtitle: 'Impulsando el Ecosistema Digital',
    description:
      'Nuestra misión es construir un ecosistema digital donde las empresas puedan operar a su máxima capacidad. Optimizamos el rendimiento de tu empresa con software a medida y transformamos ideas en soluciones escalables.',
    benefits: ['Escalabilidad absoluta', 'Transformación Digital', 'Eficiencia Operativa', 'Seguridad de Datos'],
    dark: true,
  },
  {
    num: '03',
    name: 'Experiencia Multisectorial',
    subtitle: 'Soluciones para industrias clave',
    description:
      'Contamos con amplia experiencia creando soluciones robustas para sectores altamente exigentes como la minería, agricultura y otras industrias clave que requieren sistemas precisos y eficientes.',
    benefits: ['Minería', 'Agricultura', 'Comercio B2B', 'Servicios Empresariales'],
    dark: false,
  },
];

export default function About() {
  return (
    <section className="bg-[#F7F6F2] text-[#111113] py-16 md:py-24 border-b border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 mb-14 border-b border-[#E4E4E7]">
          <div className="lg:col-span-8">
            <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#EA580C] mb-3">
              01 / Sobre Nosotros
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#111113]">
              Ingeniería de software pensada para la operación real.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              Construimos herramientas digitales duraderas para empresas en Perú que buscan orden, velocidad y control total de su tecnología.
            </p>
          </div>
        </div>

        {/* 3-Col Editorial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between border ${
                item.dark
                  ? 'bg-[#0E0E11] text-white border-[#27272A]'
                  : 'bg-white text-[#111113] border-[#E4E4E7]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-semibold text-[#EA580C]">{item.num}</span>
                  <span
                    className={`text-[11px] font-medium px-2.5 py-1 rounded-md ${
                      item.dark
                        ? 'bg-[#18181B] text-zinc-400 border border-[#27272A]'
                        : 'bg-[#F4F4F5] text-[#52525B]'
                    }`}
                  >
                    {item.subtitle}
                  </span>
                </div>

                <h2 className={`text-2xl font-bold tracking-tight mb-3 ${item.dark ? 'text-white' : 'text-[#111113]'}`}>
                  {item.name}
                </h2>
                <p className={`text-sm leading-relaxed mb-6 ${item.dark ? 'text-zinc-400' : 'text-[#52525B]'}`}>
                  {item.description}
                </p>
              </div>

              <div className={`pt-5 border-t ${item.dark ? 'border-[#27272A]' : 'border-[#E4E4E7]'}`}>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {item.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0" />
                      <span className={item.dark ? 'text-zinc-300' : 'text-[#27272A]'}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Strip */}
        <div className="bg-[#0E0E11] text-white rounded-2xl border border-[#27272A] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1.5">
              ¿Listo para trabajar con un equipo técnico directo?
            </h3>
            <p className="text-sm text-zinc-400">
              Agenda una reunión de diagnóstico sin costo y revisemos la arquitectura de tu proyecto.
            </p>
          </div>
          <a
            href={`https://wa.me/51959464155?text=${encodeURIComponent('Hola AlphaSoft, me gustaría conversar sobre un proyecto para mi empresa.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold rounded-lg transition-colors shrink-0 cursor-pointer"
          >
            <span>Agendar Diagnóstico</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
