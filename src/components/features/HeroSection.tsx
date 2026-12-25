"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TypingStep } from "./Typing";

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  // Suivi du scroll de la section Hero par rapport au viewport
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // L'animation se termine progressivement lorsque la section quitte l'écran
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.8], [0, 100]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-[90vh] w-full px-4 md:px-8 lg:px-12 pt-10 pb-20 overflow-hidden"
    >
      {/* Content box minimaliste façon écran */}
      <motion.div
        style={{ opacity, y, scale }}
        className="w-full max-w-3xl rounded-2xl border border-border/60 bg-card/60 backdrop-blur-md shadow-xl overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Barre supérieure de l'écran */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border/40 bg-muted/20">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-foreground/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-foreground/10" />
          </div>
          <span className="text-[11px] font-mono tracking-wider text-muted-foreground/60">
            about.tsx
          </span>
          <div className="w-8" />
        </div>

        {/* Zone d'affichage de l'écran */}
        <div className="flex items-center justify-center min-h-[220px] md:min-h-[260px] px-6 py-10 md:px-12 md:py-14 text-left">
          <TypingStep
            text={[
                "Salut et bienvenue 😄 !",
                "Ingénieur développeur Fullstack orienté BI",
                "Je suis passionné par le développement web",
                "La création d'applications desktop avec Nextron (Electron + Next.js)",
                "Je conçois des applications modernes et performantes",
                "Je me familiarise avec les bases de données relationnelles et analytiques 〽"

            ]}
            speed={12}
            startAt={0}
            pause={2000}
          />
        </div>
      </motion.div>
    </section>
  );
}
