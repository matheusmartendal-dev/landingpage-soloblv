import { motion } from "motion/react";
import { ArrowUpRight, Search, Key, Compass } from "lucide-react";

interface CircularCTAProps {
  iconType?: "arrow" | "search" | "key" | "compass";
  onClick?: () => void;
  className?: string;
  tooltipText?: string;
}

export default function CircularCTA({
  iconType = "arrow",
  onClick,
  className = "",
  tooltipText,
}: CircularCTAProps) {
  const getIcon = () => {
    switch (iconType) {
      case "search":
        return <Search size={16} strokeWidth={2} id="cta-search-icon" />;
      case "key":
        return <Key size={16} strokeWidth={2} id="cta-key-icon" />;
      case "compass":
        return <Compass size={16} strokeWidth={2} id="cta-compass-icon" />;
      case "arrow":
      default:
        return <ArrowUpRight size={16} strokeWidth={2} id="cta-arrow-icon" />;
    }
  };

  return (
    <div className={`relative group inline-block ${className}`} id={`cta-container-${iconType}`}>
      <motion.button
        id={`cta-button-${iconType}`}
        onClick={onClick}
        className="w-12 h-12 rounded-full bg-[#D8D8D2] text-[#111111] flex items-center justify-center transition-colors duration-300 hover:bg-white cursor-pointer shadow-lg outline-none focus:ring-1 focus:ring-[#C9C7BA] focus:ring-offset-2 focus:ring-offset-[#111111]"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        aria-label={tooltipText || "Interactive Call to Action"}
      >
        {getIcon()}
      </motion.button>
      
      {tooltipText && (
        <span 
          id={`cta-tooltip-${iconType}`}
          className="absolute left-1/2 -translate-x-1/2 -top-8 px-2 py-1 bg-[#151515] text-[#D8D8D2]/80 text-[10px] tracking-wider uppercase font-light whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-[#D8D8D2]/10"
        >
          {tooltipText}
        </span>
      )}
    </div>
  );
}
