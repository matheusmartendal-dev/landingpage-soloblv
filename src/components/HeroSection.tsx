import { motion } from "motion/react";
import StaggerText from "./StaggerText";

interface HeroSectionProps {
  onSeeHomeClick: () => void;
}

export default function HeroSection({ onSeeHomeClick }: HeroSectionProps) {
  return (
    <section
      id="hero-section"
      className="relative min-h-[100dvh] md:min-h-screen w-full bg-[#111111] overflow-hidden flex flex-col justify-between"
    >
      {/* Background Architectural Tower Image */}
      <div className="absolute inset-0 w-full h-full z-0" id="hero-bg-frame">
        <motion.img
          id="hero-bg-image"
          src="https://i.imgur.com/XDS2p3S.jpeg"
          alt="Solo Blvd. Residential Tower Facade"
          className="w-full h-full object-cover object-[62%_center] md:object-right"
          initial={{ scale: 1.0, opacity: 0.85 }}
          animate={{ scale: 1.0, opacity: 0.95 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Soft elegant vignette overlays */}
        <div id="vignette-overlay-1" className="absolute inset-0 bg-black/45 z-10 mixture-overlay" />
        <div
          id="vignette-overlay-2"
          className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#111111] z-10"
        />
        
        {/* Architectural vertical thin ruler lines */}
        <div className="absolute left-[8%] inset-y-0 w-[1px] bg-[#D8D8D2]/8 pointer-events-none z-10 hidden md:block" />
        <div className="absolute right-[8%] inset-y-0 w-[1px] bg-[#D8D8D2]/8 pointer-events-none z-10 hidden md:block" />
        <div className="absolute left-[30%] inset-y-0 w-[1px] bg-[#D8D8D2]/4 pointer-events-none z-10 hidden md:block" />
      </div>

      {/* Main Container - Editorial layouts */}
      <div className="relative z-20 flex-1 flex flex-col justify-between px-6 md:px-12 pt-24 md:pt-36 pb-8 md:pb-16 h-full font-sans">
        
        {/* Top Segment: Headline & Description */}
        <div className="grid grid-cols-12 gap-4 items-start w-full" id="hero-top-grid">
          
          {/* HUGE Title: Solo Blvd replaced by Logo */}
          <div className="col-span-12 lg:col-span-9" id="hero-title-col">
            <motion.div
              id="hero-title-logo-frame"
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start"
            >
              <img
                src="https://i.imgur.com/V8fzs9y.png"
                alt="Solo Blvd. Logo"
                className="h-14 sm:h-28 md:h-36 lg:h-44 xl:h-48 w-auto opacity-50 object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Metadata & Secondary narrative side blocks */}
          <div className="col-span-12 sm:col-span-6 lg:col-span-3 flex flex-col gap-6 pt-2 lg:pt-8" id="hero-meta-col">
            <motion.div
              id="hero-description-block"
              className="max-w-[240px] flex flex-col gap-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.35 }}
            >
              <span className="text-[8px] uppercase tracking-[0.3em] text-[#C9C7BA]">Empreendimento Zilli Construtora</span>
              <p className="text-[10px] md:text-xs leading-[1.3] text-[#D8D8D2]/70 font-light">
                O privilégio de residir no ápice estético e tecnológico de São José. Conectividade urbana de alto padrão.
              </p>
            </motion.div>
          </div>

        </div>

        {/* Middle Segment: Giant crossing text banner */}
        <div id="hero-amenities-strip" className="my-6 md:my-16 lg:my-20 border-t border-b border-[#D8D8D2]/10 py-6 md:py-8">
          <div className="grid grid-cols-12 gap-4 items-center" id="amenities-strip-grid">
            
            <div className="col-span-12 md:col-span-2" id="amenities-label-col">
              <span className="text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-[#C9C7BA] block pt-1 font-mono">
                Solo Blvd. Kobrasol
              </span>
            </div>

            <div className="col-span-12 md:col-span-10" id="amenities-main-col">
              <h2 className="font-display font-light text-xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[-0.04em] leading-[1.12] text-[#D8D8D2]/95">
                <StaggerText
                  text="A vista mais bela de Kobrasol. Surpreendente em cada detalhe. Conheça o Solo Blvd."
                  wordDelay={0.04}
                />
              </h2>
            </div>

          </div>
        </div>

        {/* Bottom Call to Action Frame */}
        <div id="hero-bottom-call-to-action-panel" className="w-full flex justify-between items-end border-t border-[#D8D8D2]/5 pt-8">
          <div className="space-y-1">
            <span className="text-[8px] tracking-widest text-[#D8D8D2]/40 font-mono uppercase block">Pronto para morar</span>
            <span className="text-xs text-[#D8D8D2]/80 font-light">Inspirado nos acordes de harmonia e gentileza urbana.</span>
          </div>

          <button
            onClick={onSeeHomeClick}
            className="border border-[#C9C7BA] hover:bg-[#C9C7BA]/10 text-[#C9C7BA] hover:text-white px-8 py-3 text-xs uppercase tracking-widest transition-all duration-300 cursor-pointer"
          >
            Acessar Detalhes
          </button>
        </div>

      </div>
    </section>
  );
}
