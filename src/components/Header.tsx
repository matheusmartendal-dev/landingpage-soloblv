import { motion } from "motion/react";

interface HeaderProps {
  onContactClick: () => void;
  onGalleryClick: () => void;
  onMapClick: () => void;
}

export default function Header({ onContactClick, onGalleryClick, onMapClick }: HeaderProps) {
  return (
    <header
      id="main-architectural-header"
      className="absolute top-0 left-0 right-0 z-30 flex items-start justify-between px-6 md:px-10 pt-6 md:pt-8"
    >
      {/* Brand area left empty per request */}
      <div id="brand-logo-empty" className="w-1 h-1" />

      {/* Vertical mini navigation stack */}
      <motion.nav
        id="vertical-mini-nav"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-end gap-1"
      >
        <button
          id="nav-contact-us"
          onClick={onContactClick}
          className="text-xs font-light leading-tight text-right text-[#D8D8D2]/80 hover:text-[#D8D8D2] transition-colors focus:underline outline-none cursor-pointer"
        >
          Falar com Consultor
        </button>
        <button
          id="nav-map"
          onClick={onMapClick}
          className="text-xs font-light leading-tight text-right text-[#D8D8D2]/80 hover:text-[#D8D8D2] transition-colors focus:underline outline-none cursor-pointer"
        >
          Mapa local
        </button>
        <button
          id="nav-gallery"
          onClick={onGalleryClick}
          className="text-xs font-light leading-tight text-right text-[#D8D8D2]/80 hover:text-[#D8D8D2] transition-colors focus:underline outline-none cursor-pointer"
        >
          Galeria
        </button>
        
        {/* Fine vertical hairline accent */}
        <div className="w-[1px] h-4 bg-[#D8D8D2]/12 mt-2 mr-[2px]" />
      </motion.nav>
    </header>
  );
}
