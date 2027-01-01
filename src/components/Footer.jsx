import { Phone, Mail, BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0E0E11] border-t border-[#27272A] pt-14 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 text-center md:text-left">

          <div className="md:col-span-2 flex flex-col items-center md:items-start">
            <a href="/" className="flex items-center gap-2 mb-4 hover:opacity-90 transition-opacity w-fit cursor-pointer">
              <img src="/icons/logo-80.png" alt="AlphaSoft Logo" width="40" height="40" loading="lazy" className="w-9 h-9 md:w-10 md:h-10 object-contain drop-shadow-[0_0_8px_rgba(249,115,22,0.25)]" />
              <div className="flex flex-col leading-none text-left">
                <span className="font-extrabold text-base md:text-lg tracking-tight text-white">
                  ALPHA<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-500">SOFT</span>
                </span>
                <span className="text-[8px] md:text-[9px] tracking-[0.18em] text-slate-400 uppercase font-medium mt-0.5">
                  Innovation Technology
                </span>
              </div>
            </a>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm mx-auto md:mx-0 mb-6 leading-relaxed">
              Sistemas empresariales, plataformas SaaS y desarrollo de software a medida para empresas que buscan control y escalabilidad.
            </p>
            <div className="flex items-center gap-5">
              <a href="https://wa.me/51959464155?text=Hola%20AlphaSoft%2C%20me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n%20sobre%20sus%20servicios." target="_blank" rel="noopener noreferrer" className="text-zinc-300 hover:text-orange-400 transition-colors inline-flex items-center gap-2 text-xs font-medium bg-[#18181B] border border-[#27272A] px-3.5 py-2 rounded-lg" aria-label="WhatsApp">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-orange-400 shrink-0" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
                </svg>
                <span>WhatsApp Directo</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm md:text-base text-white font-semibold mb-3.5">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li><a href="/" className="text-slate-400 hover:text-orange-400 transition-colors">Inicio</a></li>
              <li><a href="/nosotros" className="text-slate-400 hover:text-orange-400 transition-colors">Nosotros</a></li>
              <li><a href="/servicios" className="text-slate-400 hover:text-orange-400 transition-colors">Servicios</a></li>
              <li><a href="/sistemas" className="text-slate-400 hover:text-orange-400 transition-colors">Sistemas</a></li>
              <li><a href="/a-medida" className="text-slate-400 hover:text-orange-400 transition-colors">A Medida</a></li>
              <li><a href="/portal" className="text-slate-400 hover:text-orange-400 transition-colors">Portal Clientes</a></li>
              <li><a href="/contacto" className="text-slate-400 hover:text-orange-400 transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm md:text-base text-white font-semibold mb-3.5">Contacto</h4>
            <ul className="space-y-3.5 text-slate-400 text-xs sm:text-sm">
              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" strokeWidth={1.8} />
                <a href="tel:959464155" className="hover:text-orange-400 transition-colors">959 464 155</a>
              </li>

              <li className="flex items-center justify-center md:justify-start gap-2.5">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" strokeWidth={1.8} />
                <a href="mailto:hola@alphasoftinnovation.com" className="hover:text-orange-400 transition-colors text-xs sm:text-sm break-all">hola@alphasoftinnovation.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-[#27272A] text-center md:flex md:justify-between md:items-center">
          <p className="text-zinc-400 text-xs md:text-sm">
            &copy; {new Date().getFullYear()} Alphasoft Innovation - RUC 20612026387 · Lima e Ica, Perú
          </p>
          <div className="mt-4 md:mt-0 flex flex-wrap justify-center md:justify-end items-center gap-4 md:gap-6 text-xs md:text-sm text-zinc-400">
            <a href="/libro-de-reclamaciones" className="flex items-center gap-2 hover:text-white transition-colors bg-[#18181B] px-3 py-1.5 rounded-lg border border-[#27272A] hover:border-orange-500/40 text-zinc-300">
              <BookOpen className="w-4 h-4 text-orange-400 shrink-0" strokeWidth={1.8} />
              Libro de Reclamaciones
            </a>
            <a href="/terminos" className="hover:text-white transition-colors">Términos de Servicio</a>
            <a href="/privacidad" className="hover:text-white transition-colors">Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
