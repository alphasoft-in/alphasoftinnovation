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
    <section className="bg-[#F7F6F2] text-[#111113] py-14 md:py-20 border-b border-[#E4E4E7]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C2410C] mb-3">
            02 / Preguntas Frecuentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#111113]">
            Resolvemos tus dudas técnicas y comerciales.
          </h2>
        </div>

        <div className="bg-white border border-[#E4E4E7] rounded-2xl divide-y divide-[#E4E4E7] px-6 sm:px-8">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-base sm:text-lg font-semibold text-[#111113]">{item.q}</span>
                  <span className="text-xl font-semibold text-[#C2410C] shrink-0">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-[#52525B] leading-relaxed pr-8">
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
