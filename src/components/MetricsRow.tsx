import { motion } from "motion/react";
import { MetricItem } from "../types";

interface MetricsRowProps {
  metrics: MetricItem[];
  className?: string;
}

export default function MetricsRow({ metrics, className = "" }: MetricsRowProps) {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      id="metrics-container"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-5%" }}
      className={`border-t border-[#D8D8D2]/20 pt-6 md:pt-10 ${className}`}
    >
      <div className="grid grid-cols-3 max-sm:grid-cols-1 gap-6 md:gap-8 lg:gap-12" id="metrics-grid">
        {metrics.map((m, idx) => (
          <motion.div
            key={idx}
            id={`metric-item-${idx}`}
            variants={itemVariants}
            className="flex flex-col relative group"
          >
            {/* Elegant architectural metric label number */}
            <div className="flex items-start" id={`metric-number-wrapper-${idx}`}>
              <span
                id={`metric-value-${idx}`}
                className="font-display font-light text-[#D8D8D2]/85 tracking-[-0.06em] text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none select-none"
              >
                {m.value}
              </span>
              <span
                id={`metric-unit-${idx}`}
                className="text-[10px] sm:text-xs font-light text-[#C9C7BA] pt-2 ml-1"
              >
                {m.unit}
              </span>
            </div>

            {/* Metric caption label */}
            <div className="mt-2 md:mt-3 flex flex-col" id={`metric-label-wrapper-${idx}`}>
              <span
                id={`metric-label-${idx}`}
                className="text-[10px] md:text-xs tracking-wide uppercase text-[#D8D8D2]/75 leading-tight font-sans transition-colors duration-300 group-hover:text-[#D8D8D2]"
              >
                {m.label}
              </span>
              
              {m.description && (
                <span
                  id={`metric-desc-${idx}`}
                  className="text-[9px] text-[#D8D8D2]/40 font-light mt-1 hidden sm:block"
                >
                  {m.description}
                </span>
              )}
            </div>

            {/* Subtle design block accent line */}
            <div className="absolute left-0 bottom-0 w-8 h-[1px] bg-[#C9C7BA]/0 group-hover:bg-[#C9C7BA]/30 transition-all duration-500" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
