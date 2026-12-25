"use client";

import React, { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useTransform } from "framer-motion";

type Props = {
  children: React.ReactNode;
  duration?: number;
};

export const SuperMarquee = ({ children, duration = 30 }: Props) => {
  return (
    <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max">
        {[0, 1].map((index) => (
          <motion.div
            key={index}
            aria-hidden={index === 1}
            className="flex shrink-0 items-stretch gap-4 pr-4"
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{
              duration,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {children}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

type InteractiveMarqueeProps = {
  children: React.ReactNode;
  duration?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
};

export const InteractiveMarquee = ({
  children,
  duration = 30,
  direction = "left",
  pauseOnHover = true,
}: InteractiveMarqueeProps) => {
  const isHovered = useRef(false);
  const progress = useMotionValue(0); // Progression entre 0 et 100 (%)

  useAnimationFrame((_, delta) => {
    if (pauseOnHover && isHovered.current) return;

    // Calcul du déplacement par frame selon la durée (en secondes)
    const step = (delta / 1000 / duration) * 100;
    const next = (progress.get() + step) % 100;
    progress.set(next);
  });

  // "left" : 0% -> -100% | "right" : -100% -> 0%
  const x = useTransform(progress, (v) =>
    direction === "left" ? `${-v}%` : `${v - 100}%`
  );

  return (
    <div
      className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      onMouseEnter={() => {
        isHovered.current = true;
      }}
      onMouseLeave={() => {
        isHovered.current = false;
      }}
    >
      <div className="flex w-max">
        {[0, 1].map((index) => (
          <motion.div
            key={index}
            aria-hidden={index === 1}
            style={{ x }}
            className="flex shrink-0 items-stretch gap-4 pr-4 will-change-transform"
          >
            {children}
          </motion.div>
        ))}
      </div>
    </div>
  );
};