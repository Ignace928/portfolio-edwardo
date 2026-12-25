"use client";

import { cn } from "@/lib/utils";
import { motion, useInView } from "framer-motion";
import * as React from "react";

export function LettersPullUp({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const splittedText = text.split("");

  return (
    <div className="flex justify-center">
      {splittedText.map((current, i) => (
        <LetterItem key={i} char={current} index={i} className={className} />
      ))}
    </div>
  );
}

function LetterItem({
  char,
  index,
  className = "",
}: {
  char: string;
  index: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ y: 10, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{
        delay: index * 0.04,
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={cn(
        "text-xl text-center sm:text-2xl font-bold tracking-tighter md:text-3xl md:leading-16",
        className
      )}
    >
      {char === " " ? <span>&nbsp;</span> : char}
    </motion.div>
  );
}