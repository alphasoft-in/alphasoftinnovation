const services = [
  {
    num: '01',
    name: 'Diseño y Desarrollo Web',
    subtitle: 'Tu escaparate digital 24/7',
    description:
      'Creación de páginas web modernas, rápidas y altamente funcionales para potenciar tu presencia digital. Optimizadas para velocidad, SEO y conversión.',
    benefits: ['Diseño responsivo', 'Optimización SEO', 'Alta velocidad de carga', 'Experiencia de usuario (UX)'],
  },
  {
    num: '02',
    name: 'Sistemas a Medida',
    subtitle: 'Soluciones exclusivas para tu negocio',
    description:
      'Diseño y creación de aplicaciones o sistemas web adaptados a las reglas específicas de cada negocio. Lo que necesites, lo construimos.',
    benefits: ['Escalabilidad absoluta', 'Licencia corporativa dedicada', 'Sin cobros por usuario', 'Alineado a tus procesos'],
  },
  {
    num: '03',
    name: 'Automatización de Procesos',
    subtitle: 'Eficiencia y productividad',
    description:
      'Implementación de herramientas de software para agilizar tareas repetitivas y elevar los índices de productividad, reduciendo errores humanos.',
    benefits: ['Menos tareas manuales', 'Reducción de errores', 'Ahorro de horas hombre', 'Flujos continuos'],
  },
  {
    num: '04',
    name: 'Integraciones API & SUNAT',
    subtitle: 'Ecosistemas conectados',
    description:
      'Conectamos tu ERP, pasarelas de pago, OSE/SUNAT, WhatsApp y plataformas externas mediante APIs seguras y documentadas.',
    benefits: ['Facturación electrónica', 'Webhooks en tiempo real', 'Sincronización de stock', 'Seguridad OAuth / JWT'],
  },
  {
    num: '05',
    name: 'Analítica y Ciencia de Datos',
    subtitle: 'Decisiones basadas en datos',
    description:
      'Transformamos tus datos operativos en tableros gerenciales claros para controlar márgenes, rotación de inventario y flujo de caja.',
    benefits: ['Dashboards en vivo', 'Reportes automatizados', 'KPIs por sede', 'Exportación limpia'],
  },
  {
    num: '06',
    name: 'Consultoría & Cloud',
    subtitle: 'Infraestructura confiable',
    description:
      'Auditoría de sistemas existentes, migración a la nube y soporte técnico continuo para garantizar disponibilidad del 99.9%.',
    benefits: ['Backups automáticos', 'Monitoreo 24/7', 'Optimización de costos', 'Soporte directo'],
  },
];

export default function Services() {
  return (
    <section className="bg-[#F7F6F2] text-[#111113] py-12 md:py-16 border-b border-[#E4E4E7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 mb-10 border-b border-[#E4E4E7]">
          <div className="lg:col-span-8">
            <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C2410C] mb-3">
              01 / Portafolio de Servicios
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-[-0.03em] leading-[1.08] text-[#111113]">
              Soluciones técnicas diseñadas para generar retorno real.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
              Desde portales corporativos ultrarrápidos hasta sistemas empresariales complejos conectados a SUNAT.
            </p>
          </div>
        </div>

        {/* 6-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {services.map((srv, idx) => (
            <div
              key={srv.num}
              className="bg-white border border-[#E4E4E7] hover:border-[#111113]/30 rounded-2xl p-7 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-semibold text-[#C2410C]">{srv.num}</span>
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#F4F4F5] text-[#52525B]">
                    {srv.subtitle}
                  </span>
                </div>
                <h2 className="text-xl font-bold tracking-tight text-[#111113] mb-2.5">{srv.name}</h2>
                <p className="text-sm text-[#52525B] leading-relaxed mb-6">{srv.description}</p>
              </div>

              <div className="pt-4 border-t border-[#E4E4E7]">
                <ul className="space-y-2">
                  {srv.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-xs font-medium text-[#27272A]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Light CTA */}
        <div className="bg-white text-[#111113] rounded-2xl border border-[#E4E4E7] p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight mb-1.5">
              ¿No sabes qué arquitectura necesita tu empresa?
            </h3>
            <p className="text-sm text-[#52525B]">
              Cuéntanos tu flujo actual y te proponemos una ruta técnica clara y cotizada.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/contacto"
              className="px-5 py-3 bg-[#F7F6F2] hover:bg-[#E4E4E7] border border-[#D4D4D8] text-[#111113] text-sm font-medium rounded-lg transition-colors"
            >
              Ir a Contacto
            </a>
            <a
              href={`https://wa.me/51959464155?text=${encodeURIComponent('Hola AlphaSoft, quiero información sobre sus servicios de desarrollo.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#111113] hover:bg-[#EA580C] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              <span>Consultar por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
