import { motion } from 'framer-motion';

const technologies = [
  { name: 'JavaScript', icon: '/icons/tech/javascript.svg' },
  { name: 'TypeScript', icon: '/icons/tech/typescript.svg' },
  { name: 'React', icon: '/icons/tech/react.svg' },
  { name: 'Node.js', icon: '/icons/tech/nodejs.svg' },
  { name: 'Python', icon: '/icons/tech/python.svg' },
  { name: 'TailwindCSS', icon: '/icons/tech/tailwindcss.svg' },
  { name: 'PostgreSQL', icon: '/icons/tech/postgresql.svg' },
  { name: 'Astro', icon: '/icons/tech/astro.svg' },
  { name: 'Java', icon: '/icons/tech/java.svg' },
  { name: 'AWS', icon: '/icons/tech/aws.svg' },
];

export default function Technologies() {
  const duplicatedTech = [...technologies, ...technologies];

  return (
    <section className="py-14 md:py-20 bg-[#F7F6F2] text-[#111113] border-b border-[#E4E4E7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 md:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#EA580C] mb-2">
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

      <div className="relative w-full overflow-hidden">
        <div className="absolute top-0 left-0 w-20 sm:w-28 h-full bg-gradient-to-r from-[#F7F6F2] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-20 sm:w-28 h-full bg-gradient-to-l from-[#F7F6F2] to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-4 w-max pr-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 28,
              ease: 'linear',
            },
          }}
        >
          {duplicatedTech.map((tech, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-[#0E0E11] border border-[#27272A] px-4 py-2.5 rounded-xl cursor-default"
            >
              <img
                src={tech.icon}
                alt={tech.name}
                className="w-5 h-5 object-contain"
                width="20"
                height="20"
                loading="lazy"
              />
              <span className="text-zinc-200 text-xs sm:text-sm font-medium">{tech.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
