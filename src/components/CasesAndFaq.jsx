import { useState } from 'react';

const faqs = [
  {
    q: '¿Cuánto tiempo toma desarrollar un sistema a medida?',
    a: 'Un MVP funcional suele estar listo entre 3 y 6 semanas, con entregas semanales verificables desde la primera semana.',
  },
  {
    q: '¿El código fuente pasa a ser propiedad de mi empresa?',
    a: 'Sí. Al finalizar el proyecto, entregamos el repositorio, la documentación técnica y el control total de tu infraestructura.',
  },
  {
    q: '¿Pueden integrar el sistema con facturación electrónica SUNAT?',
    a: 'Sí. Contamos con conectores probados para emisión de boletas, facturas, notas de crédito y guías de remisión vía OSE/SUNAT.',
  },
  {
    q: '¿Ofrecen soporte y mantenimiento después del lanzamiento?',
    a: 'Sí. Brindamos planes de soporte continuo, monitoreo cloud, backups automáticos y evolución de nuevas funcionalidades.',
  },
];

export default function CasesAndFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#0E0E11] text-white py-20 md:py-24 border-b border-[#27272A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#EA580C] mb-3">
            02 / Preguntas Frecuentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
            Resolvemos tus dudas técnicas y comerciales.
          </h2>
        </div>

        <div className="divide-y divide-[#27272A] border-y border-[#27272A]">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-semibold text-white">{item.q}</span>
                  <span className="text-xl font-mono text-[#EA580C] shrink-0">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-zinc-400 leading-relaxed pr-8">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
