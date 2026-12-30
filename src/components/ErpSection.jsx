const capabilities = [
  {
    title: 'Facturación Electrónica SUNAT',
    desc: 'Emisión de boletas, facturas, notas de crédito y guías de remisión validadas al instante.',
  },
  {
    title: 'Inventario & Kardex Multialmacén',
    desc: 'Control exacto de stock, transferencias entre sedes, alertas de reposición y costos.',
  },
  {
    title: 'Reportes Gerenciales en Vivo',
    desc: 'Márgenes por producto, flujo de caja diario y cuentas por cobrar sin exportar a Excel.',
  },
  {
    title: 'Roles, Permisos y Auditoría',
    desc: 'Trazabilidad completa de cada movimiento realizado por tus vendedores o administradores.',
  },
];

export default function ErpSection() {
  return (
    <section className="bg-[#0E0E11] text-white py-20 md:py-28 border-b border-[#27272A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left 6 Cols: Editorial Copy */}
          
    param($m)
    $tag = $m.Value
    $tag = $tag -replace "\s*initial=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*whileInView=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*viewport=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*transition=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "<motion\.div", "<div"
    return $tag
  
            <span className="inline-block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#EA580C] mb-3">
              02 / Sistema Insignia
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.08] text-white mb-5">
              Un ERP diseñado para la realidad operativa de tu empresa.
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8">
              Olvídate de adaptar tu negocio a softwares rígidos o pagar licencias por cada usuario adicional. Implementamos nuestro núcleo ERP adaptado a tus reglas de negocio.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-9">
              {capabilities.map((cap) => (
                <div key={cap.title} className="border-t border-[#27272A] pt-4">
                  <h3 className="text-sm font-semibold text-white mb-1">{cap.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{cap.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/sistemas"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <span>Conocer el ERP</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="/a-medida"
                className="inline-flex items-center px-5 py-3 bg-[#18181B] hover:bg-[#27272A] border border-[#27272A] text-zinc-200 text-sm font-medium rounded-lg transition-colors cursor-pointer"
              >
                ¿Necesitas algo a medida?
              </a>
            </div>
          </div>

          {/* Right 6 Cols: Clean Product Console Preview */}
          
    param($m)
    $tag = $m.Value
    $tag = $tag -replace "\s*initial=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*whileInView=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*viewport=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "\s*transition=\{\{[^}]*\}\}", ""
    $tag = $tag -replace "<motion\.div", "<div"
    return $tag
  
            <div className="bg-[#141418] border border-[#27272A] rounded-2xl overflow-hidden shadow-2xl">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#18181B] border-b border-[#27272A]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                  <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                </div>
                <span className="text-[11px] text-zinc-400">erp.alphasoftinnovation.com</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  SUNAT OK
                </span>
              </div>

              {/* Console Body */}
              <div className="p-6 space-y-5">
                {/* Top KPIs */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#0E0E11] border border-[#27272A]">
                    <div className="text-[11px] text-zinc-400">Ventas del Día</div>
                    <div className="text-lg sm:text-xl font-bold text-white mt-1">S/ 14,820</div>
                    <div className="text-[10px] text-emerald-400 mt-1">+12.4% vs ayer</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#0E0E11] border border-[#27272A]">
                    <div className="text-[11px] text-zinc-400">Comprobantes</div>
                    <div className="text-lg sm:text-xl font-bold text-white mt-1">184</div>
                    <div className="text-[10px] text-zinc-400 mt-1">100% aceptados</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#0E0E11] border border-[#27272A]">
                    <div className="text-[11px] text-zinc-400">Stock Crítico</div>
                    <div className="text-lg sm:text-xl font-bold text-[#EA580C] mt-1">3 ítems</div>
                    <div className="text-[10px] text-zinc-400 mt-1">Alerta automática</div>
                  </div>
                </div>

                {/* Recent Invoices Table */}
                <div className="rounded-xl bg-[#0E0E11] border border-[#27272A] overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-[#27272A] flex items-center justify-between text-[11px] font-medium text-zinc-400">
                    <span>Últimos Comprobantes Emitidos</span>
                    <span>Estado OSE</span>
                  </div>
                  <div className="divide-y divide-[#27272A] text-xs">
                    <div className="px-4 py-3 flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-white">F001-004821</span>
                        <span className="text-zinc-400 ml-2.5">Corporación Andina S.A.C.</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-white">S/ 3,450.00</span>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400">Aceptado</span>
                      </div>
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-white">B001-019204</span>
                        <span className="text-zinc-400 ml-2.5">Cliente Mostrador</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-white">S/ 280.00</span>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400">Aceptado</span>
                      </div>
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between">
                      <div>
                        <span className="font-semibold text-white">T001-000912</span>
                        <span className="text-zinc-400 ml-2.5">Guía de Remisión Electrónica</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-zinc-400">Sede Norte → Sur</span>
                        <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400">Validado</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
