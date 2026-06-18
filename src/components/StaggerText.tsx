import { motion } from "motion/react";

interface StaggerTextProps {
  text: string;
  className?: string;
  delay?: number;
  wordDelay?: number;
}

export default function StaggerText({
  text,
  className = "",
  delay = 0,
  wordDelay = 0.035,
}: StaggerTextProps) {
  const words = text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: wordDelay,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 18,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {words.map((word, idx) => (
        <span key={idx} className="inline-block whitespace-nowrap mr-[0.25em]">
          <motion.span className="inline-block" variants={itemVariants}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
