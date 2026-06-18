import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NearbyCategory, PlaceItem } from "../types";
import { MapPin, Compass, ExternalLink } from "lucide-react";

interface NearbyPlacesSectionProps {
  categories: NearbyCategory[];
}

export default function NearbyPlacesSection({ categories }: NearbyPlacesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0].id);
  const [activePlace, setActivePlace] = useState<PlaceItem | null>(null);

  return (
    <section id="nearby-section" className="relative w-full bg-[#111111] py-24 md:py-36 border-t border-[#D8D8D2]/10">
      {/* Background elegant editorial text watermark styling */}
      <div className="absolute right-4 top-10 pointer-events-none select-none overflow-hidden z-0 opacity-[0.02] hidden lg:block">
        <span className="font-display font-light text-[24vw] leading-none tracking-tighter text-[#D8D8D2]">Wireless</span>
      </div>

      <div className="max-w-[1500px] mx-auto px-6 md:px-10 relative z-10" id="nearby-container">
        
        {/* Section Title Header */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6" id="nearby-header">
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#C9C7BA]">Conveniences & Proximities</span>
            <h2 className="font-display font-light text-4xl md:text-5xl lg:text-6xl tracking-[-0.05em] text-[#D8D8D2]">
              Diplomatic Enclave
            </h2>
          </div>
          <p className="text-xs text-[#D8D8D2]/60 font-light max-w-sm leading-relaxed">
            Situated on Wireless Road — the ultimate premium master address. Bordered by pristine embassies, private estates, and luxury lifestyle epicenters.
          </p>
        </div>

        {/* Rows listing */}
        <div id="nearby-rows-container" className="border-b border-[#D8D8D2]/18">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;

            return (
              <motion.div
                key={cat.id}
                id={`nearby-category-row-${cat.id}`}
                className="border-t border-[#D8D8D2]/18 py-8 md:py-12 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="grid grid-cols-12 gap-6 items-center">
                  
                  {/* Category Identification */}
                  <div className="col-span-12 md:col-span-5 flex items-baseline gap-4 md:gap-8" id={`category-meta-${cat.id}`}>
                    <span className="text-xs font-mono text-[#C9C7BA] font-light min-w-[24px]">
                      {cat.index}
                    </span>
                    <button
                      id={`category-btn-${cat.id}`}
                      onClick={() => setSelectedCategory(cat.id)}
                      className="font-display font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[-0.06em] text-left text-[#D8D8D2]/55 hover:text-[#D8D8D2] transition-colors focus:text-[#D8D8D2] outline-none cursor-pointer"
                    >
                      {cat.title}
                    </button>
                  </div>

                  {/* List of Places (Responsive) */}
                  <div className="col-span-12 md:col-span-7" id={`places-wrapper-${cat.id}`}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id={`places-grid-${cat.id}`}>
                      {cat.places.map((place, pIdx) => (
                        <div
                          key={pIdx}
                          id={`place-card-${cat.id}-${pIdx}`}
                          onClick={() => setActivePlace(place)}
                          className="p-4 border border-[#D8D8D2]/8 bg-[#151515] hover:border-[#C9C7BA]/50 transition-all duration-300 group cursor-pointer flex flex-col justify-between min-h-[110px]"
                        >
                          <div id={`place-inner-${cat.id}-${pIdx}`}>
                            <div className="flex items-center gap-1 text-[8px] uppercase tracking-widest text-[#C9C7BA] mb-1 font-mono">
                              <MapPin size={8} /> Nearby Address
                            </div>
                            <h4 className="text-xs font-light text-[#D8D8D2] group-hover:text-white transition-colors">
                              {place.name}
                            </h4>
                          </div>

                          <div className="flex items-end justify-between pt-4" id={`place-footer-${cat.id}-${pIdx}`}>
                            <span className="text-[10px] font-mono font-light text-[#D8D8D2]/50">
                              {place.distance}
                            </span>
                            {place.minutesByFoot && (
                              <span className="text-[9px] text-[#C9C7BA] font-light italic">
                                ~{place.minutesByFoot}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Detail Panel Overlay Drawer if active */}
        <AnimatePresence>
          {activePlace && (
            <motion.div
              id="place-details-drawer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              className="mt-8 p-6 bg-[#151515] border border-[#C9C7BA]/30 max-w-xl flex items-start gap-4"
            >
              <div className="p-3 bg-[#D8D8D2]/10 text-[#C9C7BA] flex items-center justify-center">
                <Compass size={20} className="animate-spin-slow" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-widest text-[#C9C7BA] font-mono">Proximity Compass</span>
                  <button
                    id="close-place-details"
                    onClick={() => setActivePlace(null)}
                    className="text-[10px] text-[#D8D8D2]/45 hover:text-[#D8D8D2] uppercase underline cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
                <h4 className="font-display font-light text-lg text-[#D8D8D2]">{activePlace.name}</h4>
                <p className="text-xs text-[#D8D8D2]/60 font-light leading-relaxed">
                  Located a mere <span className="text-white font-mono">{activePlace.distance}</span> away from the main portal of 98 Wireless. Accessible via custom chauffeured Bentley services or a peaceful sidewalk stroll around Wireless Road.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
