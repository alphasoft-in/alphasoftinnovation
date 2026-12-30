import { Phone, Mail, BookOpen, MessageCircle } from 'lucide-react';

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
                <MessageCircle className="w-4 h-4 text-orange-400 shrink-0" strokeWidth={1.8} />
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
            &copy; {new Date().getFullYear()} Alphasoft Innovation - RUC 20612026387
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
