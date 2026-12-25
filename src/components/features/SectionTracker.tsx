"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { SECTIONS } from "@/core/constants";

interface SectionTrackerProps {
  sections: { id: string; title: string }[];
  click: (id: string) => void;
}

export function SectionTracker({ sections, click }: SectionTrackerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState<string>("hero");

  // Use scroll spy to detect active section
  const { scrollYProgress } = useScroll({ container: containerRef });

  // Track active section based on scroll position
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: containerRef.current,
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [containerRef, sections]);

  return (
    <div className="flex items-center gap-1 md:gap-4" role="navigation" aria-label="Sections du portfolio">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => click(section.id)}
          className={`
            relative px-3 py-1.5 md:px-4 md:py-2 text-sm md:text-base font-medium rounded-xl
            transition-all duration-200 ease-out
            ${activeSection === section.id
              ? "bg-primary text-primary-foreground shadow-[0_2px_8px_rgb(34_197_94/0.3)]"
              : "text-muted-foreground/70 hover:text-foreground hover:bg-accent/50"
            }
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
          `}
          aria-current={activeSection === section.id ? "location" : undefined}
        >
          {section.title}
          {/* Active indicator */}
          {activeSection === section.id && (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-primary-foreground rounded-full"
            />
          )}
        </button>
      ))}
    </div>
  );
}

// Export a scroll container provider for the section tracker
export function ScrollSpyProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return <div ref={ref} className="h-screen overflow-y-auto">{children}</div>;
}