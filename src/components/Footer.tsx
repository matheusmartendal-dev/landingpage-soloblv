import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";

interface FooterProps {
  onContactClick: () => void;
  onGalleryClick: () => void;
  onMapClick: () => void;
}

export default function Footer({ onContactClick, onGalleryClick, onMapClick }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="main-architectural-footer"
      className="bg-white border-t border-neutral-200 px-6 md:px-10 py-12 md:py-16 text-neutral-500 font-sans relative z-20"
    >
      <div className="max-w-[1500px] mx-auto space-y-12" id="footer-inner-wrapper">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start" id="footer-main-row">
          
          {/* Brand identifier */}
          <div className="md:col-span-3 space-y-1" id="footer-brand-col">
            <h4 className="font-display font-light text-lg tracking-tight text-neutral-900 uppercase select-none">
              Solo <span className="text-neutral-400">Blvd.</span>
            </h4>
            <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-mono">
              Zilli Construtora &mdash; Kobrasol
            </p>
          </div>

          {/* Copy statement */}
          <div className="md:col-span-6 max-w-md" id="footer-copy-col">
            <p className="text-xs font-light leading-relaxed text-neutral-600">
              Apartamentos de alto padrão residencial planejados sob medida com altíssimo rigor construtivo e segurança intuitiva no bairro Kobrasol.
            </p>
            <div className="mt-4 text-[9px] uppercase tracking-wider text-neutral-400 font-mono">
              &copy; {new Date().getFullYear()} ZILLI CONSTRUTORA. Todos os direitos reservados.
            </div>
          </div>

          {/* Navigation link triggers */}
          <div className="md:col-span-3 flex flex-col md:items-end gap-2" id="footer-links-col">
            <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-400 mb-1 font-mono">
              Navegação
            </span>
            <button
              id="footer-contact"
              onClick={onContactClick}
              className="text-xs font-light text-neutral-500 hover:text-neutral-900 transition-colors focus:underline outline-none text-left md:text-right cursor-pointer"
            >
              Falar com um Consultor
            </button>
            <button
              id="footer-map"
              onClick={onMapClick}
              className="text-xs font-light text-neutral-500 hover:text-neutral-900 transition-colors focus:underline outline-none text-left md:text-right cursor-pointer"
            >
              Mapa & Localização
            </button>
            <button
              id="footer-gallery"
              onClick={onGalleryClick}
              className="text-xs font-light text-neutral-500 hover:text-neutral-900 transition-colors focus:underline outline-none text-left md:text-right cursor-pointer"
            >
              Galeria do Empreendimento
            </button>
          </div>

        </div>

        {/* Bottom hairline row with absolute scroll to top */}
        <div className="pt-8 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="footer-ruler-row">
          <div className="flex flex-wrap gap-4 text-[9px] uppercase tracking-wider text-neutral-400 font-mono">
            <span>Política de Privacidade</span>
            <span>&bull;</span>
            <span>Termos de Uso</span>
          </div>

          {/* Scroll to top button */}
          <button
            id="scroll-to-top-btn"
            onClick={handleScrollToTop}
            className="group flex items-center gap-2 text-xs font-light hover:text-neutral-950 transition-colors cursor-pointer"
            aria-label="Scroll immediately to top"
          >
            <span>Voltar ao topo</span>
            <span className="w-8 h-8 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-400 group-hover:border-neutral-900 group-hover:text-neutral-900 transition-all duration-300">
              <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
            </span>
          </button>
        </div>

      </div>
    </footer>
  );
}
