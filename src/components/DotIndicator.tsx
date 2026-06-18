import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface SectionAnchor {
  id: string;
  label: string;
}

interface DotIndicatorProps {
  sections: SectionAnchor[];
}

export default function DotIndicator({ sections }: DotIndicatorProps) {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      id="vertical-navigation-dots"
      className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col items-end gap-5 z-40"
    >
      {sections.map((section, idx) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            id={`dot-btn-${section.id}`}
            onClick={() => scrollToSection(section.id)}
            className="group flex items-center gap-3 cursor-pointer outline-none text-right"
            aria-label={`Scroll to ${section.label}`}
          >
            {/* Minimalist tooltip that fades in on hover */}
            <span
              id={`dot-label-${section.id}`}
              className="text-[9px] uppercase tracking-[0.2em] font-light text-[#D8D8D2] opacity-0 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none pr-1 select-none"
            >
              {section.label}
            </span>

            <div className="relative flex items-center justify-center w-3 h-3">
              <motion.div
                id={`dot-ring-${section.id}`}
                className="absolute inset-0 rounded-full border border-[#D8D8D2]/40"
                initial={false}
                animate={{
                  scale: isActive ? 1.5 : 0,
                  opacity: isActive ? 1 : 0,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              />
              <div
                id={`dot-core-${section.id}`}
                className={`w-1 h-1 rounded-full transition-all duration-300 ${
                  isActive ? "bg-[#D8D8D2]" : "bg-[#D8D8D2]/35 group-hover:bg-[#D8D8D2]/80"
                }`}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
