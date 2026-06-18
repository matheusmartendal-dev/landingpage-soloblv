import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import FadeUp from "./FadeUp";

interface DifferentialCategory {
  title: string;
  subtitle: string;
  items: string[];
  image: string;
}

const DIFFERENTIALS: Record<string, DifferentialCategory> = {
  seguranca: {
    title: "Segurança Intuitiva",
    subtitle: "Natureza + percepção",
    items: [
      "Segurança redobrada com o uso de eclusa no hall de entrada",
      "Portas das áreas comuns com controle de acesso eletrônico",
      "Áreas comuns monitoradas por câmeras",
      "Entrada dos apartamentos com fechadura eletrônica",
      "Circuito fechado de televisão (CFTV)"
    ],
    image: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Para_1.jpg"
  },
  smarthome: {
    title: "Smart Home",
    subtitle: "Modernidade + praticidade",
    items: [
      "Persianas com acionamento elétrico nos quartos",
      "Entrada dos apartamentos com fechadura eletrônica",
      "Portas das áreas comuns com controle de acesso eletrônico",
      "Vaga para carregamento de carro elétrico",
      "Delivery Hub: Food box e Shop in box",
      "Wi-Fi de alta performance nas áreas comuns"
    ],
    image: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Para_2.jpg"
  },
  qualidade: {
    title: "Altíssima Qualidade",
    subtitle: "Perfeição + vida cotidiana",
    items: [
      "Piso porcelanato amplo no apartamento e vinílico nos dormitórios/suítes",
      "Todos os tetos residenciais rebaixados em gesso",
      "Sacadas gourmet completas com churrasqueira a carvão",
      "Infraestrutura para ar-condicionado split nos dormitórios, sala e sacada",
      "Sistema de água quente nos banheiros, cozinha e sacadas",
      "Persianas integradas com acionamento elétrico nos quartos",
      "Manta de atenuação acústica de alto desempenho entre pavimentos"
    ],
    image: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Para_3.jpg"
  },
  sustentabilidade: {
    title: "Sustentabilidade",
    subtitle: "Natureza + percepção",
    items: [
      "Iluminação inteligente em LED em todas as áreas comuns",
      "Captação eficiente de água pluvial para limpeza e jardim",
      "Sanitários equipados com sistema inteligente dual flush",
      "Sistemas de medição e hidrômetros individuais",
      "Painéis de energia elétrica solar para as dependências comuns",
      "Coleta seletiva planejada para lixo, óleo de cozinha, pilhas e baterias"
    ],
    image: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Para_4.jpg"
  }
};

interface DifferentialsSectionProps {
  onCtaClick: () => void;
}

export default function DifferentialsSection({ onCtaClick }: DifferentialsSectionProps) {
  const [activeTab, setActiveTab] = useState<string>("seguranca");

  return (
    <section 
      id="differentials-section" 
      className="relative w-full bg-[#1C1C1C] py-20 md:py-32 border-t border-[#D8D8D2]/10 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[30vw] h-[30vw] bg-[#C9C7BA]/2 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Vertical Segmented Index */}
          <FadeUp direction="right" distance={30} duration={1.2} className="lg:col-span-3 space-y-2">
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#C9C7BA] uppercase block">
              Diferenciais de Luxo
            </span>
            <span className="text-4xl md:text-5xl font-display font-light text-[#D8D8D2]/30">
              / 03
            </span>
          </FadeUp>

          {/* Right Column: Content Flow */}
          <div className="lg:col-span-9 space-y-12">
            
            {/* Header Title Grid */}
            <FadeUp direction="up" distance={40} duration={1.1}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D8D8D2]/10" id="diff-header">
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C9C7BA] block font-mono mb-3">
                    Sustentabilidade e Tecnologia
                  </span>
                  <h2 className="font-display font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#D8D8D2] tracking-[-0.05em] leading-[1.12]">
                    Diferenciais Solo Blvd.
                  </h2>
                </div>
                <p className="text-xs text-[#D8D8D2]/55 font-light leading-relaxed max-w-sm">
                  Cada elemento do Solo Blvd. foi desenhado para criar uma atmosfera de excelência, integrando sofisticação construtiva e inteligência ecológica.
                </p>
              </div>
            </FadeUp>

            {/* Unified Accordion (Sanfona) Stack */}
            <FadeUp direction="up" delay={0.1} distance={30} duration={1.2} className="space-y-4 w-full" id="diff-accordion-stack">
              {Object.entries(DIFFERENTIALS).map(([key, data]) => {
                const isOpen = activeTab === key;
                return (
                  <div 
                    key={key} 
                    className={`border transition-all duration-300 ${
                      isOpen 
                        ? "border-[#C9C7BA] bg-[#111111] shadow-xl" 
                        : "border-[#D8D8D2]/8 bg-[#111111]/30 hover:border-[#D8D8D2]/30"
                    }`}
                  >
                    <button
                      type="button"
                      id={`diff-tab-btn-${key}`}
                      onClick={() => setActiveTab(isOpen ? "" : key)}
                      className="w-full text-left px-6 py-5 sm:py-6 flex justify-between items-center outline-none cursor-pointer focus:outline-none"
                    >
                      <div className="space-y-1">
                        <span className={`text-[9px] font-mono uppercase tracking-wider transition-colors duration-300 ${
                          isOpen ? "text-[#C9C7BA]" : "text-[#D8D8D2]/45"
                        }`}>
                          {data.subtitle}
                        </span>
                        <h3 className={`text-xl sm:text-2xl font-display font-light transition-colors duration-300 ${
                          isOpen ? "text-white" : "text-[#D8D8D2]/80"
                        }`}>
                          {data.title}
                        </h3>
                      </div>
                      
                      {/* Plus / Minus indicator or rotating arrow */}
                      <div className="shrink-0 ml-4">
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors duration-300 ${
                            isOpen ? "border-[#C9C7BA] text-[#C9C7BA]" : "border-[#D8D8D2]/15 text-[#D8D8D2]/40"
                          }`}
                        >
                          <ChevronDown size={16} />
                        </motion.div>
                      </div>
                    </button>

                    {/* Collapsible expanded section block content */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-8 pt-2">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-4 border-t border-[#D8D8D2]/10">
                              
                              {/* Items List (col-span-7) */}
                              <div className="lg:col-span-7">
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5" id={`diff-items-${key}`}>
                                  {data.items.map((item, idx) => (
                                    <li 
                                      key={idx} 
                                      className="flex items-start gap-2.5 p-3.5 bg-[#151515] border border-[#D8D8D2]/5 hover:border-[#C9C7BA]/20 transition-all duration-300"
                                    >
                                      <span className="text-[#C9C7BA] text-xs pt-0.5 font-mono">➜</span>
                                      <span className="text-xs text-[#D8D8D2]/85 leading-relaxed font-light">
                                        {item}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              {/* Category Image (col-span-5) */}
                              <div className="lg:col-span-5 relative h-56 sm:h-72 lg:h-auto min-h-[220px] border border-[#D8D8D2]/10 overflow-hidden bg-[#151515]">
                                <img 
                                  src={data.image} 
                                  alt={data.title}
                                  className="w-full h-full object-cover object-center transition-all duration-700 hover:scale-[1.03]"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-transparent to-transparent pointer-events-none" />
                              </div>

                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </FadeUp>

            {/* Accent Footer inside panel leading to form */}
            <FadeUp direction="up" delay={0.2} distance={20} className="w-full mt-12 pt-8 border-t border-[#D8D8D2]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-[11px] text-[#D8D8D2]/50 font-light italic">
                Deseja falar diretamente com nossa equipe de concierge para tirar dúvidas específicas?
              </span>
              <button
                onClick={onCtaClick}
                className="bg-[#D8D8D2] text-[#111111] hover:bg-white px-8 py-3.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 shrink-0 cursor-pointer shadow-lg outline-none"
              >
                Falar com um consultor
              </button>
            </FadeUp>

          </div>

        </div>

      </div>
    </section>
  );
}
