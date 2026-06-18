import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MoveRight, Layers } from "lucide-react";
import FadeUp from "./FadeUp";

interface FloorPlan {
  id: string;
  name: string;
  size: string;
  rooms: string;
  suites: string;
  churrasqueira: string;
  desc: string;
  blueprintUrl: string;
}

export default function FloorPlansSection() {
  const [activePlanIdx, setActivePlanIdx] = useState(0);

  const PLANS: FloorPlan[] = [
    {
      id: "planta-98",
      name: "3 dorm | 98 m² | 1 Suíte",
      size: "98 m²",
      rooms: "3 Dormitórios",
      suites: "1 Suíte + Lavabo",
      churrasqueira: "Sacada com churrasqueira a carvão",
      desc: "Apartamento majestoso com excelente espaço social totalmente integrado, sacada gourmet ampla e ótimo direcionamento solar em todas as estações.",
      blueprintUrl: "https://i.imgur.com/XqIbHjQ.png"
    },
    {
      id: "planta-95",
      name: "3 dorm | 95 m² | 1 Suíte",
      size: "95 m²",
      rooms: "3 Dormitórios",
      suites: "1 Suíte",
      churrasqueira: "Churrasqueira a carvão privativa",
      desc: "Distribuição inteligente que separa perfeitamente a ala íntima das salas integradas, trazendo máximo silêncio e repouso.",
      blueprintUrl: "https://i.imgur.com/aAhg97L.png"
    },
    {
      id: "planta-77",
      name: "2 dorm | 77 m² | 1 Suíte",
      size: "77 m²",
      rooms: "2 Dormitórios",
      suites: "1 Suíte",
      churrasqueira: "Sacada gourmet com churrasqueira",
      desc: "Excelente integração espacial unindo um living multifuncional à sacada gourmet. Ideal para casais jovens ou pequenas famílias.",
      blueprintUrl: "https://i.imgur.com/qoUQ3Xf.png"
    },
    {
      id: "planta-76",
      name: "2 dorm | 76 m² | 1 Suíte",
      size: "76 m²",
      rooms: "2 Dormitórios",
      suites: "1 Suíte",
      churrasqueira: "Churrasqueira integrada",
      desc: "Planta primorosa com máxima engenharia acústica de lajes e ótima distribuição de cômodos em 76 metros de área real bem aproveitada.",
      blueprintUrl: "https://i.imgur.com/lAKGZML.png"
    },
    {
      id: "planta-74",
      name: "2 dorm | 74 m² | 1 Suíte",
      size: "74 m²",
      rooms: "2 Dormitórios",
      suites: "1 Suíte",
      churrasqueira: "Sacada gourmet integrada",
      desc: "Funcionalidade planejada com altíssimo rigor construtivo da Zilli. Espaço social integrado proporcionando leveza para os ritmos felizes da sua casa.",
      blueprintUrl: "https://i.imgur.com/aXa3BC1.png"
    }
  ];

  return (
    <section 
      id="floorplans-section" 
      className="relative w-full bg-[#1C1C1C] py-20 md:py-32 border-t border-[#D8D8D2]/10 overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Vertical Segmented Index */}
          <FadeUp direction="right" distance={30} duration={1.2} className="lg:col-span-3 space-y-2">
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#C9C7BA] uppercase block">
              Esboço Arquitetônico
            </span>
            <span className="text-4xl md:text-5xl font-display font-light text-[#D8D8D2]/30">
              / 05
            </span>
          </FadeUp>

          {/* Right Column: Original content flow */}
          <div className="lg:col-span-9 space-y-12">
            
            {/* Floor plans Section Header - Standardized Row */}
            <FadeUp direction="up" distance={40} duration={1.1}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D8D8D2]/10 mb-8" id="plans-header">
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C9C7BA] font-mono block mb-3">Esboços de Engenharia</span>
                  <h2 className="font-display font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[-0.05em] text-[#D8D8D2] leading-[1.12]">
                    Plantas do Solo Blvd.
                  </h2>
                </div>
                <p className="text-xs text-[#D8D8D2]/55 font-light leading-relaxed max-w-sm shrink-0">
                  Plantas modernas e harmoniosas planejadas sob medida para seu bem-estar e máxima mobilidade espacial.
                </p>
              </div>
            </FadeUp>

            {/* Interactive layout carousel cards */}
            <div className="flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-12" id="plans-contents">
          
          {/* Mobile/Tablet Selector Tab Bar (Visible only on mobile/tablet, wrapped so ALL 5 buttons are always visible) */}
          <FadeUp direction="up" delay={0.05} className="lg:hidden w-full flex flex-wrap gap-2.5 pb-2" id="mobile-plans-selector">
            {PLANS.map((plan, idx) => {
              const isSelected = activePlanIdx === idx;
              return (
                <button
                  key={plan.id}
                  onClick={() => setActivePlanIdx(idx)}
                  className={`flex-1 min-w-[110px] sm:min-w-[140px] px-3.5 py-3 text-center border text-xs font-mono tracking-wider transition-all duration-300 ${
                    isSelected 
                      ? "border-[#C9C7BA] bg-[#111111] text-[#C9C7BA] font-semibold" 
                      : "border-[#D8D8D2]/8 bg-[#111111]/30 text-white/70 hover:border-[#D8D8D2]/30"
                  }`}
                >
                  {plan.size} | {plan.rooms.split(" ")[0]}D
                </button>
              );
            })}
          </FadeUp>

          {/* Blueprint Render container (On mobile, this appears high up right under the mobile tabs) */}
          <FadeUp direction="scale" delay={0.1} duration={1.2} className="order-1 lg:order-2 lg:col-span-7 bg-[#222222] border border-[#D8D8D2]/12 p-3 sm:p-4 md:p-8 relative aspect-[4/3] flex items-center justify-center group shadow-xl ml-0" id="plan-blueprint-card">
            <div className="absolute top-3 right-3 z-20 bg-[#151515] px-2.5 py-1 border border-[#D8D8D2]/10 flex items-center gap-1.5 pointer-events-none text-[8px] sm:text-[9px] uppercase tracking-widest text-[#D8D8D2]/50 font-mono">
              <Layers size={10} className="text-[#C9C7BA]" />
              <span className="text-white">Planta Humanizada</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePlanIdx}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full flex items-center justify-center"
              >
                <img 
                  src={PLANS[activePlanIdx].blueprintUrl} 
                  alt={`Planta humanizada ${PLANS[activePlanIdx].name}`}
                  className="w-full h-full object-contain max-h-[250px] sm:max-h-[380px] md:max-h-[480px] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </AnimatePresence>

            {/* Blueprint Grid Watermark background */}
            <div className="absolute inset-0 bg-grid-matrix opacity-[0.01] pointer-events-none" />
          </FadeUp>

          {/* Details & Desktop Selector trigger options */}
          <FadeUp direction="up" delay={0.2} distance={30} className="order-2 lg:order-1 lg:col-span-5 space-y-6 lg:space-y-8 w-full" id="plans-options">
            
            {/* Desktop Selector (Hidden on mobile) */}
            <div className="hidden lg:flex flex-col gap-3">
              {PLANS.map((plan, idx) => {
                const isSelected = activePlanIdx === idx;
                return (
                  <button
                    key={plan.id}
                    id={`plan-select-btn-${plan.id}`}
                    onClick={() => setActivePlanIdx(idx)}
                    className={`w-full text-left p-5 border transition-all duration-300 flex items-center justify-between outline-none cursor-pointer ${
                      isSelected 
                        ? "border-[#C9C7BA] bg-[#111111]" 
                        : "border-[#D8D8D2]/8 bg-[#111111]/30 hover:border-[#D8D8D2]/30"
                    }`}
                  >
                    <div>
                      <span className="text-lg font-display font-light text-white block">
                        {plan.name}
                      </span>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-[#D8D8D2]/50 mt-1 block">
                        {plan.rooms}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xl font-display font-normal text-[#C9C7BA]">
                        {plan.size}
                      </span>
                      {isSelected && <MoveRight size={16} className="text-[#C9C7BA]" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Render selected specifications in custom grid cards */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlanIdx}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.35 }}
                className="space-y-4 pt-1 lg:pt-6 lg:border-t lg:border-[#D8D8D2]/10"
                id="plan-specifications-col"
              >
                {/* Visual badge info box for active plan name on mobile */}
                <div className="lg:hidden flex flex-col gap-1 border-b border-[#D8D8D2]/10 pb-4">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-[#C9C7BA]">Planta Selecionada</span>
                  <span className="text-lg font-display font-light text-white">{PLANS[activePlanIdx].name}</span>
                </div>

                <p className="text-xs text-[#D8D8D2]/70 leading-relaxed font-light">
                  {PLANS[activePlanIdx].desc}
                </p>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2">
                  <div className="p-3 bg-[#111111] border border-[#D8D8D2]/5 font-mono">
                    <span className="text-[8px] uppercase text-[#D8D8D2]/40 block">Dormitórios</span>
                    <span className="text-xs text-[#D8D8D2] block font-light mt-1">{PLANS[activePlanIdx].rooms}</span>
                  </div>
                  <div className="p-3 bg-[#111111] border border-[#D8D8D2]/5 font-mono">
                    <span className="text-[8px] uppercase text-[#D8D8D2]/40 block">Suítes</span>
                    <span className="text-xs text-[#D8D8D2] block font-light mt-1">{PLANS[activePlanIdx].suites}</span>
                  </div>
                  <div className="p-3 bg-[#111111] border border-[#D8D8D2]/5 font-mono col-span-2">
                    <span className="text-[8px] uppercase text-[#D8D8D2]/40 block">Churrasqueira</span>
                    <span className="text-xs text-[#C9C7BA] block font-light mt-1">{PLANS[activePlanIdx].churrasqueira}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </FadeUp>

        </div>

          </div>

        </div>

      </div>
    </section>
  );
}
