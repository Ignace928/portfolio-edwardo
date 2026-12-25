"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    },
  },
};

export default function AnimatedProfile() {
  const { scrollYProgress } = useScroll();

  // Animation de scroll pour l'IMAGE uniquement : rapetisse de 1 à 0 entre 0% et 15%
  const imageScale = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  // Animation de scroll pour le TEXTE uniquement : monte vers le haut (-80px) et s'estompe (1 -> 0)
  const textY = useTransform(scrollYProgress, [0, 0.15], [0, -80]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  // Masque tout le conteneur une fois que les deux animations sont terminées à 15%
  const visibility = useTransform(scrollYProgress, (value) =>
    value >= 0.15 ? "hidden" : "visible"
  );

  return (
    <motion.div
      style={{ visibility }}
      className="relative z-10 pointer-events-none flex flex-col md:flex-row items-center justify-center gap-6 px-4"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col md:flex-row items-center justify-center gap-6 w-full max-w-4xl"
      >
        {/* 1. Wrapper de scroll pour l'IMAGE (zoom arrière / scale) */}
        <motion.div style={{ scale: imageScale }} className="flex-shrink-0">
          {/* Wrapper d'entrée au chargement */}
          <motion.div variants={imageVariants} className="relative">
            <div
              className="absolute inset-0 rounded-full border-4 border-primary shadow-[0_0_20px_var(--color-primary)]"
              style={{ padding: "4px" }}
            />
            <img
              src="/ssdfh65984324sqsdfizdopi9556.jpg"
              alt="Edwardo Ignace"
              className="relative rounded-full object-cover border-4 border-primary shadow-[0_0_20px_var(--color-primary)]"
              style={{
                width: "200px",
                height: "200px",
              }}
            />
          </motion.div>
        </motion.div>

        {/* 2. Wrapper de scroll pour le TEXTE (déplacement vers le haut + opacité) */}
        <motion.div style={{ y: textY, opacity: textOpacity }} className="flex-1">
          {/* Wrapper d'entrée au chargement */}
          <motion.div variants={textVariants}>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-center md:text-left">
              RAHARIMALALA<br />
              Santatry Ny Aina Edwardo Ignace
            </h1>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
