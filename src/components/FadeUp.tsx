import { ReactNode } from "react";
import { motion } from "motion/react";

interface FadeUpProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  triggerOnce?: boolean;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'none';
  distance?: number;
  id?: string;
}

export default function FadeUp({
  children,
  delay = 0,
  duration = 1.1,
  className = "",
  triggerOnce = true,
  direction = 'up',
  distance = 40,
  id,
}: FadeUpProps) {
  const getInitialPosition = () => {
    switch (direction) {
      case 'up': return { y: distance, x: 0, opacity: 0 };
      case 'down': return { y: -distance, x: 0, opacity: 0 };
      case 'left': return { x: distance, y: 0, opacity: 0 };
      case 'right': return { x: -distance, y: 0, opacity: 0 };
      case 'scale': return { scale: 0.95, opacity: 0, x: 0, y: 0 };
      case 'none': return { opacity: 0, x: 0, y: 0 };
    }
  };

  const getAnimatePosition = () => {
    switch (direction) {
      case 'scale': return { scale: 1, opacity: 1, x: 0, y: 0 };
      default: return { y: 0, x: 0, opacity: 1 };
    }
  };

  return (
    <motion.div
      id={id}
      initial={getInitialPosition()}
      whileInView={getAnimatePosition()}
      viewport={{ once: triggerOnce, margin: "-12% 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // cinematic luxury bezier (easeOutExpo style)
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

