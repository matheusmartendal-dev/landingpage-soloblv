import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryCarouselProps {
  isOpen: boolean;
  onClose: () => void;
}

const GALLERY_PHOTOS = [
  {
    url: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Ksa_5.jpg",
    title: "Visão Externa",
    description: "Uma perspectiva extraordinária que destaca os imponentes traços contemporâneos e a arquitetura autoral do Solo Blvd.",
  },
  {
    url: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Ksa_2.jpg",
    title: "Quarto Principal",
    description: "Dormitórios amplos planejados para proporcionar aconchego absoluto, iluminação natural e excelente conforto acústico.",
  },
  {
    url: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Ksa_6.jpg",
    title: "Sala de Estar",
    description: "Living sofisticado e ambientes sociais integrados com perfeição, exaltando a espacialidade e o acabamento de altíssimo padrão.",
  },
  {
    url: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Ksa_4.jpg",
    title: "Sacada Ampla",
    description: "Sacada panorâmica generosa com conexão perfeita para reunir a família sob vistas distribuídas e privilegiadas de São José.",
  },
  {
    url: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Ksa_3.jpg",
    title: "Vista e Espaço Gourmet",
    description: "Ampla integração voltada à sofisticação gastronômica com churrasqueira a carvão e sofisticação em cada detalhe.",
  },
];

export default function GalleryCarousel({ isOpen, onClose }: GalleryCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="gallery-carousel-overlay" className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111] text-[#D8D8D2]">
          {/* Header */}
          <div className="px-6 md:px-10 py-6 border-b border-[#D8D8D2]/10 flex items-center justify-between z-10">
            <div>
              <span className="text-[9px] uppercase tracking-[0.34em] text-[#C9C7BA]">Visual Presentation</span>
              <h4 className="font-display font-light text-lg tracking-tight">98 Wireless Portfolio</h4>
            </div>
            
            <button
              id="close-gallery-btn"
              onClick={onClose}
              className="w-10 h-10 border border-[#D8D8D2]/10 flex items-center justify-center hover:bg-[#D8D8D2]/5 text-[#D8D8D2]/60 hover:text-[#D8D8D2] transition-colors cursor-pointer"
              aria-label="Close Gallery Portfolio"
            >
              <X size={16} />
            </button>
          </div>

          {/* Main Photo Canvas */}
          <div className="flex-1 relative flex items-center justify-center p-4 overflow-hidden">
            {/* Nav Left */}
            <button
              id="gallery-nav-left"
              onClick={handlePrev}
              className="absolute left-6 md:left-10 w-12 h-12 border border-[#D8D8D2]/10 rounded-full flex items-center justify-center hover:bg-[#D8D8D2]/5 text-[#D8D8D2]/70 hover:text-[#D8D8D2] transition-colors z-20 cursor-pointer"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Photo Slide Frame */}
            <div className="w-full max-w-5xl aspect-[16/10] sm:aspect-[16/9] relative z-10 overflow-hidden border border-[#D8D8D2]/10">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={GALLERY_PHOTOS[currentIndex].url}
                  alt={GALLERY_PHOTOS[currentIndex].title}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                />
              </AnimatePresence>
            </div>

            {/* Nav Right */}
            <button
              id="gallery-nav-right"
              onClick={handleNext}
              className="absolute right-6 md:right-10 w-12 h-12 border border-[#D8D8D2]/10 rounded-full flex items-center justify-center hover:bg-[#D8D8D2]/5 text-[#D8D8D2]/70 hover:text-[#D8D8D2] transition-colors z-20 cursor-pointer"
              aria-label="Next slide"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Caption & Controls Footer */}
          <div className="px-6 md:px-10 py-8 border-t border-[#D8D8D2]/10 bg-[#151515] flex flex-col md:flex-row md:items-center justify-between gap-6 z-10">
            {/* Meta Data */}
            <div className="max-w-xl space-y-1">
              <span className="text-[10px] uppercase font-mono tracking-wider text-[#C9C7BA]">
                Residence Aspect {currentIndex + 1} of {GALLERY_PHOTOS.length}
              </span>
              <h5 className="font-display font-light text-xl text-[#D8D8D2]">
                {GALLERY_PHOTOS[currentIndex].title}
              </h5>
              <p className="text-xs text-[#D8D8D2]/60 font-light leading-relaxed">
                {GALLERY_PHOTOS[currentIndex].description}
              </p>
            </div>

            {/* Thumbnail preview rail */}
            <div className="flex items-center gap-2 overflow-x-auto py-1 scrollbar-none" id="gallery-thumbnail-rail">
              {GALLERY_PHOTOS.map((photo, idx) => (
                <button
                  key={idx}
                  id={`gallery-thumb-${idx}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative w-16 h-10 overflow-hidden border transition-all duration-300 flex-shrink-0 cursor-pointer ${
                    currentIndex === idx ? "border-[#C9C7BA] opacity-100 scale-105" : "border-transparent opacity-40 hover:opacity-80"
                  }`}
                >
                  <img src={photo.url} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
