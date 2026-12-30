const technologies = [
  { name: 'TypeScript', role: 'Tipado estricto', icon: '/icons/tech/typescript.svg' },
  { name: 'React', role: 'Interfaces web', icon: '/icons/tech/react.svg' },
  { name: 'Astro', role: 'Arquitectura web', icon: '/icons/tech/astro.svg' },
  { name: 'Node.js', role: 'Servicios & APIs', icon: '/icons/tech/nodejs.svg' },
  { name: 'Python', role: 'Automatización & Datos', icon: '/icons/tech/python.svg' },
  { name: 'Java', role: 'Sistemas corporativos', icon: '/icons/tech/java.svg' },
  { name: 'PostgreSQL', role: 'Base de datos', icon: '/icons/tech/postgresql.svg' },
  { name: 'TailwindCSS', role: 'Diseño de interfaz', icon: '/icons/tech/tailwindcss.svg' },
  { name: 'JavaScript', role: 'Ecosistema web', icon: '/icons/tech/javascript.svg' },
  { name: 'AWS', role: 'Infraestructura cloud', icon: '/icons/tech/aws.svg' },
];

export default function Technologies() {
  return (
    <section className="py-14 md:py-20 bg-[#F7F6F2] text-[#111113] border-b border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C2410C] mb-2">
              03 / Stack Tecnológico
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111113]">
              Herramientas probadas en producción.
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#52525B] max-w-md">
            Elegimos tecnologías modernas, mantenibles y con respaldo empresarial a largo plazo.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="flex items-center gap-3.5 bg-white border border-[#E4E4E7] hover:border-[#111113]/30 transition-colors px-4 py-3.5 rounded-xl"
            >
              <img
                src={tech.icon}
                alt={tech.name}
                className="w-6 h-6 object-contain shrink-0"
                width="24"
                height="24"
                loading="lazy"
              />
              <div className="min-w-0">
                <div className="text-[#111113] text-xs sm:text-sm font-semibold truncate">{tech.name}</div>
                <div className="text-[#52525B] text-[11px] truncate">{tech.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
