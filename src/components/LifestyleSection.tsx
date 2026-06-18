import { motion } from "motion/react";
import CircularCTA from "./CircularCTA";

interface LifestyleSectionProps {
  onCtaClick: () => void;
}

export default function LifestyleSection({ onCtaClick }: LifestyleSectionProps) {
  return (
    <section id="lifestyle-section" className="relative w-full bg-[#111111] py-24 md:py-36 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 relative" id="lifestyle-container">
        
        {/* Asymmetric layout grid structure */}
        <div className="relative w-full" id="lifestyle-canvas-wrapper">
          
          {/* Giant overlapping statement title */}
          <div className="absolute -top-[12%] left-[10%] lg:left-[15%] z-20 pointer-events-none select-none max-w-4xl">
            <h3 className="font-display font-light text-[15vw] sm:text-[12vw] md:text-[10vw] lg:text-[8vw] tracking-[-0.07em] leading-[0.82] text-[#D8D8D2]/90 flex flex-col">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                The best
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="block pl-[10%]"
              >
                comes
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="block pl-[35%] italic text-[#C9C7BA]"
              >
                as
              </motion.span>
            </h3>
          </div>

          {/* Luxury pool/terrace image block */}
          <motion.div
            id="lifestyle-image-block"
            className="relative h-[480px] sm:h-[580px] md:h-[680px] w-full mt-16 md:mt-24 overflow-hidden z-10 border border-[#D8D8D2]/10 group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Zoom-on-hover image */}
            <motion.img
              id="lifestyle-img"
              src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1600"
              alt="98 Wireless Luxurious Roman Swimming Pool Sanctuary"
              className="absolute inset-0 w-full h-full object-cover"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />
            
            {/* Soft architectural scrim overlay */}
            <div className="absolute inset-0 bg-black/35 group-hover:bg-black/25 transition-all duration-700 pointer-events-none" />

            {/* In-Image Labels: Left Top/Bottom */}
            <div className="absolute top-8 left-8 z-20 pointer-events-none" id="lifestyle-label-top">
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#C9C7BA] font-light">
                Roman Pool Sanctuary
              </span>
            </div>

            <div className="absolute bottom-8 left-8 z-20 text-left" id="lifestyle-label-bottom">
              <span className="text-xs uppercase tracking-[0.2em] text-[#D8D8D2]/80 block font-light">
                Our privilege
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-[#D8D8D2]/40 block mt-1">
                0017 / 98W
              </span>
            </div>

            {/* In-Image Descriptor block: Right-Center */}
            <div
              className="absolute right-8 md:right-[15%] bottom-24 md:bottom-1/3 z-20 bg-[#151515]/90 backdrop-blur-md p-6 border border-[#D8D8D2]/10 max-w-[260px] space-y-3"
              id="lifestyle-descriptor-card"
            >
              <div className="w-8 h-[1px] bg-[#C9C7BA]" />
              <p className="text-[10px] md:text-xs leading-[1.35] text-[#D8D8D2]/85 font-light">
                This development redefines luxury living with timeless architecture, exceptional craftsmanship and refined modern comfort. A place where space, privacy and beauty become everyday standards.
              </p>
            </div>

            {/* In-Image CTA placement */}
            <div className="absolute bottom-8 right-8 sm:right-[15%] md:right-[22%] z-20" id="lifestyle-cta">
              <CircularCTA
                iconType="arrow"
                onClick={onCtaClick}
                tooltipText="Private Invitation"
              />
            </div>

          </motion.div>

          {/* Climax overlapping standard title word at the bottom */}
          <div className="absolute -bottom-[8%] right-[5%] sm:right-[10%] lg:right-[15%] z-20 pointer-events-none select-none">
            <motion.h3
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-light text-[15vw] sm:text-[12vw] md:text-[10vw] lg:text-[8vw] tracking-[-0.07em] leading-none text-[#D8D8D2]/80 uppercase"
            >
              standard
            </motion.h3>
          </div>

        </div>

      </div>
    </section>
  );
}
