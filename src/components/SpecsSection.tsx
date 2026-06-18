import { motion } from "motion/react";
import FadeUp from "./FadeUp";

interface SpecsSectionProps {
  onCtaClick: () => void;
}

export default function SpecsSection({ onCtaClick }: SpecsSectionProps) {
  return (
    <section 
      id="specs-section" 
      className="relative w-full bg-[#151515] py-20 md:py-32 border-t border-[#D8D8D2]/10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-[#111111] via-transparent to-[#111111] opacity-60 pointer-events-none" />
      
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Column Left: High-impact typography spec stats */}
          <div className="lg:col-span-7">
            <FadeUp direction="up" distance={45} duration={1.2}>
              <span className="text-[10px] tracking-[0.3em] text-[#C9C7BA] uppercase block mb-3 font-mono">
                Solo Blvd. Residences
              </span>
              <h2 className="font-display font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#D8D8D2] tracking-[-0.05em] leading-[1.12]">
                Apartamentos de <span className="text-[#C9C7BA] font-normal">74 a 98 m²</span> de área privativa
              </h2>
            </FadeUp>

            {/* Vertical layout row of specs with custom border treatments */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 mt-8 border-t border-[#D8D8D2]/10">
              <FadeUp direction="up" delay={0.1} distance={20} className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#D8D8D2]/45 block">
                  Configuração
                </span>
                <span className="text-xl font-light text-[#D8D8D2] block">
                  2 a 3 dormitórios
                </span>
                <span className="text-[10px] text-[#D8D8D2]/40 block italic font-light">
                  Suítes refinadas
                </span>
              </FadeUp>
              
              <FadeUp direction="up" delay={0.2} distance={20} className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#D8D8D2]/45 block">
                  Status
                </span>
                <span className="text-xl font-light text-[#C9C7BA] block uppercase tracking-wider">
                  ENTREGA EM 2024
                </span>
                <span className="text-[10px] text-[#D8D8D2]/40 block italic font-light">
                  Pronto para morar
                </span>
              </FadeUp>

              <FadeUp direction="up" delay={0.3} distance={20} className="space-y-1">
                <span className="text-[10px] uppercase font-mono tracking-wider text-[#D8D8D2]/45 block">
                  Endereço Nobre
                </span>
                <span className="text-xl font-light text-[#D8D8D2] block">
                  Kobrasol, São José/SC
                </span>
                <span className="text-[10px] text-[#D8D8D2]/40 block italic font-light">
                  Av. Cruz e Souza, 537
                </span>
              </FadeUp>
            </div>

            <FadeUp direction="up" delay={0.4} distance={15} className="pt-6 text-[10px] text-[#D8D8D2]/50 font-mono italic">
              Registro Incorporação Solo Blvd &mdash; R.1/123.115
            </FadeUp>
          </div>

          {/* Column Right: Elegant interactive architectural callout card */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <FadeUp direction="scale" delay={0.15} duration={1.3}>
              <div className="bg-[#111111] p-8 md:p-10 border border-[#D8D8D2]/15 relative group">
                <div className="absolute top-0 right-0 w-16 h-[1px] bg-[#C9C7BA]/50" />
                <div className="absolute bottom-0 left-0 w-[1px] h-16 bg-[#C9C7BA]/50" />
                
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C9C7BA] block mb-2 font-mono">
                  Agende sua Visita
                </span>
                <h3 className="font-display font-light text-2xl text-white tracking-tight mb-4">
                  Vivencie a sofisticação pessoalmente
                </h3>
                <p className="text-xs text-[#D8D8D2]/65 font-light leading-relaxed mb-8">
                  Deixe seus dados para receber o book completo digital de acabamentos, tabelas de preço exclusivas e agendar uma consultoria com especialista.
                </p>

                <button
                  onClick={onCtaClick}
                  className="w-full bg-[#D8D8D2] text-[#111111] py-4 text-xs font-medium uppercase tracking-[0.15em] hover:bg-white transition-all duration-300 relative overflow-hidden group/btn shadow-xl cursor-pointer"
                >
                  <span className="relative z-10">Quero saber mais informações</span>
                </button>
              </div>
            </FadeUp>
          </div>

        </div>
      </div>
    </section>
  );
}

