import { motion } from "motion/react";
import StaggerText from "./StaggerText";
import FadeUp from "./FadeUp";

export default function ConceptSection() {
  return (
    <section 
      id="concept-section" 
      className="relative w-full bg-white py-20 md:py-32 border-t border-neutral-200/50 overflow-hidden"
    >
      {/* Decorative elegant sheet music or vector abstract piano key backdrop */}
      <div className="absolute right-0 bottom-1/4 w-1/2 opacity-[0.03] pointer-events-none select-none hidden lg:block">
        <svg viewBox="0 0 400 300" className="w-full h-auto text-neutral-400">
          <path d="M10 20 L10 280 M30 20 L30 280 M50 20 L50 280 M70 20 L70 280 M90 20 L90 280 M110 20 L110 280 M130 20 L130 280 M150 20 L150 280" stroke="currentColor" strokeWidth="2" />
          <path d="M10 50 Q100 0, 200 120 T380 220" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-[1500px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          
          {/* Left Column: Vertical Segmented Index */}
          <FadeUp direction="right" distance={30} duration={1.2} className="lg:col-span-3 space-y-1 md:space-y-2">
            <span className="text-[10px] font-mono tracking-[0.3em] text-neutral-400 uppercase block">
              Inspirado na Arte
            </span>
            <span className="text-4xl md:text-5xl font-display font-light text-neutral-300">
              / 01
            </span>
          </FadeUp>

          {/* Center/Right Column: Majestic Concept text */}
          <div className="lg:col-span-9 space-y-8 md:space-y-12">
            {/* Standardized Concept Section Header */}
            <FadeUp direction="up" distance={40} duration={1.1}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6 pb-6 border-b border-neutral-200/50" id="concept-header">
                <div className="min-w-0 max-w-2xl">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-mono block mb-2 sm:mb-3">
                    O Conceito
                  </span>
                  <h2 className="font-display font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[-0.05em] text-neutral-900 leading-[1.12]">
                    O conceito <span className="text-neutral-500">Solo Blvd.</span> é morar nos ritmos da <span className="text-neutral-400 italic">felicidade</span>
                  </h2>
                </div>
                <p className="text-xs text-neutral-500 font-light leading-relaxed max-w-xs shrink-0">
                  Uma sinfonia de sofisticação e gentileza urbana projetada meticulosamente para a sua vida cotidiana.
                </p>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 pt-2 md:pt-4">
              <FadeUp direction="up" delay={0.1} distance={25} duration={1.1}>
                <p className="text-xs sm:text-sm text-neutral-700 font-light leading-relaxed">
                  O ecossistema arquitetônico do Solo Blvd. foi inspirado nas teclas de piano que harmonizam com as cordas de violino, trazendo a leveza das notas musicais para a qualidade construtiva da <strong className="text-neutral-900 font-medium">Zilli</strong>.
                </p>
              </FadeUp>
              
              <FadeUp direction="up" delay={0.2} distance={25} duration={1.1}>
                <p className="text-xs sm:text-sm text-neutral-500 font-light leading-relaxed">
                  Este empreendimento foi planejado pensando em unir os materiais de alto padrão com nossos princípios de gentileza urbana, qualidade construtiva e segurança intuitiva.
                </p>
              </FadeUp>
            </div>

            {/* Majestic Architectural Showcase Image */}
            <motion.div 
              id="concept-image-showcase"
              initial={{ opacity: 0, y: 35, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-12%" }}
              transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-12 group overflow-hidden border border-neutral-200 bg-neutral-100 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
              <img 
                src="https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo-Home3.jpg" 
                alt="Solo Blvd. Living Experience" 
                className="w-full aspect-[16/10] md:aspect-[21/9] object-cover object-center transition-transform duration-[2000ms] ease-out group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 z-20 flex flex-col pointer-events-none">
                <span className="text-[8px] font-mono uppercase tracking-[0.25em] text-neutral-300">PERSPECTIVA ILUSTRATIVA</span>
                <span className="text-xs text-white mt-1 font-light">Elegância e amplitude nos ambientes integrados</span>
              </div>
            </motion.div>
            
            {/* Fine architectural line accent illustrating harmony */}
            <div className="relative pt-6">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="h-[1px] bg-gradient-to-r from-neutral-200 via-neutral-100 to-transparent" 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

