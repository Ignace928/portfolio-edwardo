"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";
import { TypingNoStep } from "./Typing";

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

export default function AnimatedProfile() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Suit le défilement de la piste (125vh)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Seule l'image rétrécit (1 -> 0) pendant le scroll
  const imageScale = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    // Piste de 125vh : laisse le profil visible tout en haut, puis donne la marge pour l'effet sticky
    <section
      ref={containerRef}
      id="profile"
      className="relative min-h-[125vh] w-full px-4 pt-[25vh] md:pt-[32vh]"
    >
      <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-6 md:gap-10 w-full max-w-4xl mx-auto">
        {/* 1. IMAGE : collée à l'écran (sticky) + animée en scale uniquement */}
        <div className="md:sticky md:top-28 self-center md:self-start z-10 flex-shrink-0">
          <motion.div style={{ scale: imageScale }}>
            <motion.div
              variants={imageVariants}
              initial="hidden"
              animate="visible"
              className="relative"
            >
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
        </div>

        {/* 2. NOM : aligné face au centre de l'image (200px) et défile naturellement */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
          className="flex-1 md:mt-[56px] pointer-events-none"
        >
          <h1 className="text-3xl md:text-3xl lg:text-4xl font-bold text-foreground leading-tight text-center md:text-left">
            RAHARIMALALA
            <br />
            <TypingNoStep 
              message="Santatry Ny Aina Edwardo Ignace"
              styling="text-foreground leading-relaxed"
              speed={30}
              startAt={500}
            />
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
