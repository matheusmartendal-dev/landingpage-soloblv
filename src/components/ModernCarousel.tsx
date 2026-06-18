import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import FadeUp from "./FadeUp";

interface CarouselSlide {
  image: string;
  tag: string;
  title: string;
  desc: string;
}

const SOLO_SLIDES: CarouselSlide[] = [
  {
    image: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Ksa_5.jpg",
    tag: "IMPLANTAÇÃO EXTERIOR",
    title: "Visão Externa",
    desc: "Uma perspectiva extraordinária que destaca os imponentes traços contemporâneos e a arquitetura autoral do Solo Blvd.",
  },
  {
    image: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Ksa_2.jpg",
    tag: "ÁREA ÍNTIMA",
    title: "Quarto Principal",
    desc: "Dormitórios amplos planejados para proporcionar aconchego absoluto, iluminação natural e excelente conforto acústico.",
  },
  {
    image: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Ksa_6.jpg",
    tag: "LIVING INTEGRADO",
    title: "Sala de Estar",
    desc: "Living sofisticado e ambientes sociais integrados com perfeição, exaltando a espacialidade e o acabamento de altíssimo padrão.",
  },
  {
    image: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Ksa_4.jpg",
    tag: "SACADA GOURMET",
    title: "Sacada Ampla",
    desc: "Sacada panorâmica generosa com conexão perfeita para reunir a família sob vistas privilegiadas de São José.",
  },
  {
    image: "https://zilliconstrutora.com.br/wp-content/uploads/2022/09/Solo_Ksa_3.jpg",
    tag: "ESPAÇO GOURMET",
    title: "Vista e Espaço Gourmet",
    desc: "Ampla integração voltada à sofisticação gastronômica com churrasqueira a carvão e requinte em cada detalhe.",
  },
];

export default function ModernCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SOLO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SOLO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + SOLO_SLIDES.length) % SOLO_SLIDES.length);
  };

  return (
    <section 
      id="modern-carousel-section" 
      className="relative w-full bg-[#111111] py-20 md:py-32 border-t border-[#D8D8D2]/10 overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-6 md:px-10 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Vertical Segmented Index */}
          <FadeUp direction="right" distance={30} duration={1.2} className="lg:col-span-3 space-y-2">
            <span className="text-[10px] font-mono tracking-[0.3em] text-[#C9C7BA] uppercase block">
              Galeria Visual
            </span>
            <span className="text-4xl md:text-5xl font-display font-light text-[#D8D8D2]/30">
              / 02
            </span>
          </FadeUp>

          {/* Right Column: Galeria content flow */}
          <div className="lg:col-span-9 space-y-12">
            
            {/* Header Title with fine styling lines */}
            <FadeUp direction="up" distance={40} duration={1.1}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#D8D8D2]/10" id="carousel-header">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C9C7BA] font-mono block mb-3">Visualização Tridimensional</span>
                  <h2 className="font-display font-light text-2xl sm:text-3xl md:text-4xl lg:text-5xl tracking-[-0.05em] text-[#D8D8D2] leading-[1.12]">
                    Galeria do Solo Blvd.
                  </h2>
                </div>
                
                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-xs text-[#D8D8D2]/50 font-light font-mono">
                    Aspect {currentIndex + 1} de {SOLO_SLIDES.length}
                  </span>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-10 h-10 rounded-full border border-[#D8D8D2]/10 flex items-center justify-center hover:bg-[#D8D8D2]/5 text-[#D8D8D2]/60 hover:text-[#D8D8D2] transition-colors cursor-pointer"
                    aria-label={isPlaying ? "Pause autoplay" : "Start autoplay"}
                  >
                    {isPlaying ? <Pause size={12} /> : <Play size={12} />}
                  </button>
                </div>
              </div>
            </FadeUp>

            {/* Cinematic Main Viewport Slider Frame */}
            <FadeUp direction="scale" delay={0.15} duration={1.2}>
              <div className="relative w-full aspect-[16/10] sm:aspect-[16/8] lg:aspect-[21/9] border border-[#D8D8D2]/10 overflow-hidden group">
                
                {/* Photos Slide Overlay Canvas */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    className="absolute inset-0 w-full h-full"
                    initial={{ scale: 1.04, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.97, opacity: 0 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img 
                      src={SOLO_SLIDES[currentIndex].image} 
                      alt={SOLO_SLIDES[currentIndex].title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
                  </motion.div>
                </AnimatePresence>

                {/* Nav Controls overlay on corners with interactive hover glows */}
                <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between items-center z-20 pointer-events-none">
                  <button
                    onClick={handlePrev}
                    className="w-12 h-12 rounded-full bg-black/50 border border-[#D8D8D2]/20 backdrop-blur-md flex items-center justify-center text-[#D8D8D2] hover:bg-[#D8D8D2] hover:text-[#111111] transition-all pointer-events-auto cursor-pointer"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={handleNext}
                    className="w-12 h-12 rounded-full bg-black/50 border border-[#D8D8D2]/20 backdrop-blur-md flex items-center justify-center text-[#D8D8D2] hover:bg-[#D8D8D2] hover:text-[#111111] transition-all pointer-events-auto cursor-pointer"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>

              </div>
            </FadeUp>

        {/* Dynamic description & slide indicators card placed OUTSIDE and BELOW the image to never overlap */}
        <FadeUp direction="up" delay={0.2} distance={30}>
          <div className="mt-4 p-5 md:p-6 bg-[#151515] border border-[#D8D8D2]/10 flex flex-col md:flex-row md:items-center justify-between gap-6" id="carousel-descriptor-panel">
            <div className="max-w-3xl space-y-1">
              <span className="text-[9px] uppercase font-mono tracking-widest text-[#C9C7BA]">
                {SOLO_SLIDES[currentIndex].tag}
              </span>
              <h3 className="font-display font-light text-xl sm:text-2xl text-white">
                {SOLO_SLIDES[currentIndex].title}
              </h3>
              <p className="text-xs text-[#D8D8D2]/75 font-light leading-relaxed">
                {SOLO_SLIDES[currentIndex].desc}
              </p>
            </div>
            
            {/* Slide Index Dot indicator track */}
            <div className="flex items-center gap-1.5 shrink-0">
              {SOLO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx ? "w-8 bg-[#C9C7BA]" : "w-1.5 bg-[#D8D8D2]/20 hover:bg-[#D8D8D2]/50"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </FadeUp>

        {/* Thumbnail preview segment directly under the main viewport */}
        <FadeUp direction="up" delay={0.25} distance={20}>
          <div className="flex md:grid md:grid-cols-5 gap-4 mt-6 overflow-x-auto pb-2 md:pb-0 scrollbar-none" id="carousel-thumbnails">
            {SOLO_SLIDES.map((slide, idx) => (
              <div 
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`flex-shrink-0 w-[140px] md:w-auto p-4 border transition-all duration-300 cursor-pointer relative ${
                  currentIndex === idx 
                    ? "border-[#C9C7BA] bg-[#151515]" 
                    : "border-[#D8D8D2]/8 bg-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <span className="text-[8px] font-mono text-[#C9C7BA] block mb-1">/ 0{idx + 1}</span>
                <h4 className="text-xs font-light text-[#D8D8D2] whitespace-nowrap overflow-hidden text-ellipsis">{slide.title}</h4>
              </div>
            ))}
          </div>
        </FadeUp>

          </div>

        </div>

      </div>
    </section>
  );
}
