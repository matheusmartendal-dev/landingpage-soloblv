import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Compass, Navigation, Landmark, ShoppingBag, Utensils, Award } from "lucide-react";
import FadeUp from "./FadeUp";

interface NearbyPlace {
  name: string;
  distance: string;
  category: "utilidade" | "lazer" | "comida" | "banco";
  icon: any;
  desc: string;
}

const NEARBY_PLACES_LIST: NearbyPlace[] = [
  { name: "Mercearia", distance: "110 m", category: "utilidade", icon: ShoppingBag, desc: "Acessibilidade rápida a provisões diárias de altíssima qualidade." },
  { name: "Arena Kobrasol", distance: "160 m", category: "lazer", icon: Award, desc: "Complexo esportivo de alto rendimento para atividades atléticas e bem-estar." },
  { name: "Pizzaria", distance: "250 m", category: "comida", icon: Utensils, desc: "Gastronomia refinada a passos de distância do seu portal de entrada e saída." },
  { name: "Parque de skate", distance: "270 m", category: "lazer", icon: Award, desc: "Espaço urbano de lazer para atividades recreativas ao ar livre." },
  { name: "Autoescola", distance: "270 m", category: "utilidade", icon: Compass, desc: "Serviços de conveniência no coração de Campinas." },
  { name: "Agência bancária", distance: "350 m", category: "banco", icon: Landmark, desc: "Serviços financeiros consolidados próximos das operadoras centrais." },
  { name: "Beira-mar de São José", distance: "500 m", category: "lazer", icon: Landmark, desc: "Orla magnífica ideal para caminhadas matinais, ciclismo e pôr do sol imbatível." },
  { name: "Loja de materiais de construção", distance: "550 m", category: "utilidade", icon: ShoppingBag, desc: "Amplo amparo comercial para pequenos ajustes e manutenções do cotidiano." },
  { name: "Pub", distance: "600 m", category: "comida", icon: Utensils, desc: "Vida noturna elegante e descontraída em ambientes exclusivos vizinho." },
];

export default function InteractiveMapSection() {
  const [selectedPlace, setSelectedPlace] = useState<NearbyPlace | null>(NEARBY_PLACES_LIST[0]);

  return (
    <section 
      id="map-section" 
      className="relative w-full bg-white py-20 md:py-32 border-t border-neutral-200/50 overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Vertical Segmented Index */}
          <FadeUp direction="right" distance={30} duration={1.2} className="lg:col-span-3 space-y-2">
            <span className="text-[10px] font-mono tracking-[0.3em] text-neutral-400 uppercase block">
              Entorno Privilegiado
            </span>
            <span className="text-4xl md:text-5xl font-display font-light text-neutral-300">
              / 04
            </span>
          </FadeUp>

          {/* Right Column: Map and List flow */}
          <div className="lg:col-span-9 space-y-12">
            
            {/* Interactive map Section Headings - Standardized Row */}
            <FadeUp direction="up" distance={40} duration={1.1}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-neutral-200/60 mb-8" id="map-header">
                <div className="min-w-0 max-w-2xl">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 block font-mono mb-3">
                    Localização Nobre
                  </span>
                  <h2 className="font-display font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[-0.05em] text-neutral-900 leading-[1.12]">
                    O privilégio de morar a <span className="text-neutral-500">5 minutes</span> dos principais estabelecimentos centrais!
                  </h2>
                </div>
                <p className="text-xs text-neutral-500 font-light leading-relaxed max-w-sm shrink-0">
                  Mais do que um endereço de prestígio, o Solo Blvd. proporciona <strong className="text-neutral-600 font-normal">conforto, facilidade e praticidade</strong> a poucos passos do seu lar.
                </p>
              </div>
            </FadeUp>

            {/* Brand New Grid Layout: Buttons on the left, Map & Proximity Details on the right */}
            <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start" id="map-rebound-stacked-flow">
          
          {/* LEFT SIDE: List of establishments (Stacked vertically, one under another, scrollable if overflowing) */}
          <FadeUp direction="left" delay={0.1} distance={20} className="col-span-12 sm:col-span-4 lg:col-span-4 space-y-2" id="map-list-col">
            <span className="text-[9px] uppercase tracking-widest text-neutral-400 font-mono block">
              Estabelecimentos
            </span>
            
            <div 
              className="flex flex-col gap-2 max-h-[320px] sm:max-h-[440px] lg:max-h-[500px] overflow-y-auto pr-1.5 custom-scroll scrollbox"
              id="nearby-places-interactive-list"
            >
              {NEARBY_PLACES_LIST.map((place, idx) => {
                const Icon = place.icon;
                const isSelected = selectedPlace?.name === place.name;
                return (
                  <button
                    key={idx}
                    id={`nearby-place-btn-${idx}`}
                    onClick={() => setSelectedPlace(place)}
                    className={`w-full p-2.5 sm:p-3.5 border text-left flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-3 transition-all duration-300 outline-none cursor-pointer ${
                      isSelected 
                        ? "border-neutral-900 bg-neutral-100 shadow-xs ring-1 ring-neutral-900" 
                        : "border-neutral-200 bg-neutral-50 hover:border-neutral-350"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-1 bg-white border border-neutral-100 flex-shrink-0">
                        <Icon size={12} className={isSelected ? "text-neutral-950" : "text-neutral-400"} />
                      </div>
                      <span className={`text-[10px] sm:text-xs truncate ${isSelected ? "text-neutral-900 font-semibold" : "text-neutral-700 font-light"}`}>
                        {place.name}
                      </span>
                    </div>
                    
                    <span className={`text-[8px] sm:text-[10px] font-mono shrink-0 px-1.5 py-0.5 ${
                      isSelected ? "bg-neutral-900 text-white font-medium" : "bg-neutral-200/50 text-neutral-600"
                    }`}>
                      {place.distance}
                    </span>
                  </button>
                );
              })}
            </div>
          </FadeUp>

          {/* RIGHT SIDE: Map Viewport and Proximity Details right under it */}
          <FadeUp direction="right" delay={0.25} distance={20} className="col-span-12 sm:col-span-8 lg:col-span-8 flex flex-col gap-4" id="map-iframe-container-col">
            
            {/* Map Frame Card */}
            <div className="w-full relative border border-neutral-200 bg-neutral-50 overflow-hidden shadow-sm" id="map-iframe-col">
              <div className="w-full h-[200px] sm:h-[300px] lg:h-[360px] relative">
                
                {/* Overlay Street Address Header Card */}
                <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-20 bg-white/95 backdrop-blur-sm p-2 sm:p-3.5 border border-neutral-200 max-w-[140px] sm:max-w-xs pointer-events-none shadow-xs">
                  <span className="text-[7px] sm:text-[8px] uppercase font-mono tracking-widest text-neutral-500 block leading-none">
                    Endereço Oficial Solo Blvd.
                  </span>
                  <p className="text-[8px] sm:text-[10px] text-neutral-800 font-light leading-normal mt-1">
                    Av. Cruz e Souza, 537 - Campinas, São José - SC
                  </p>
                </div>

                {/* Google Maps iFrame integration */}
                <iframe
                  src="https://maps.google.com/maps?q=Av.%20Cruz%20e%20Souza%2c%20537%20-%20Campinas%2c%20S%c3%a3o%20Jos%c3%a9%20-%20SC%2c%2088101-040&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full grayscale opacity-80 contrast-125 focus:outline-none"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Interativo Solo Blvd"
                />

                {/* Decorative border overlays */}
                <div className="absolute inset-0 border border-neutral-200/20 pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-neutral-100/10 to-transparent pointer-events-none" />
              </div>
              
              <div className="p-2.5 bg-neutral-50 px-3.5 flex items-center justify-between text-[9px] font-mono text-neutral-400 border-t border-neutral-200 select-none">
                <span>COORDENADAS: -27.5971, -48.6015</span>
                <span>São José, SC &mdash; Brasil</span>
              </div>
            </div>

            {/* Selected Detail Panel Card */}
            <AnimatePresence mode="wait">
              {selectedPlace && (
                <motion.div
                  key={selectedPlace.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="w-full bg-neutral-50 border border-neutral-200 p-4 sm:p-5 relative shadow-2xs"
                  id="map-selected-proxy-card"
                >
                  <div className="absolute top-0 left-0 w-12 h-[2.5px] bg-neutral-900" />
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-neutral-200/60">
                    <div className="min-w-0">
                      <span className="text-[7px] sm:text-[8px] uppercase tracking-widest text-[#C9C7BA] font-mono font-bold block leading-none mb-1">
                        Radar de Proximidade
                      </span>
                      <h4 className="font-display font-light text-base sm:text-lg text-neutral-900 truncate">
                        De Solo Blvd. até {selectedPlace.name}
                      </h4>
                    </div>
                    
                    <div className="flex items-center gap-1.5 shrink-0 self-start sm:self-center">
                      <span className="text-[9px] font-mono text-neutral-400">Distância:</span>
                      <span className="text-xs font-mono font-bold bg-neutral-900 text-white px-2 py-1 leading-none shadow-xs">
                        {selectedPlace.distance}
                      </span>
                    </div>
                  </div>

                  <p className="text-[10px] sm:text-xs text-neutral-600 font-light leading-relaxed mt-2.5">
                    {selectedPlace.desc} Um trajeto curto, seguro e extremamente prático a partir do seu novo endereço de luxo.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </FadeUp>

          </div>

        </div>

      </div>

      </div>
    </section>
  );
}
