"use client";

import { Card } from "../ui/card";
import ThemeSwitcher from "./themeSwitcher";
import ModeRoundedSwitcher from "./modeChooseRound";
import { SectionTracker } from "./SectionTracker";
import { SECTIONS } from "@/core/constants";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface StickyNavigationProps {
  onScrollToSection: (id: string) => void;
}

export function StickyNavigation({ onScrollToSection }: StickyNavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    onScrollToSection(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "px-0 pt-0" : "px-4 pt-4"
      )}
    >
      <Card
        className={cn(
          "mx-auto backdrop-blur-xl transition-all duration-300",
          isScrolled
            ? "max-w-full rounded-none border-x-0 border-t-0 border-b border-border/50 bg-background/85 shadow-md"
            : "max-w-7xl rounded-2xl border border-border/50 bg-card/75 shadow-sm"
        )}
      >
        <div className="w-full flex items-center justify-between px-4 sm:px-6 h-16 gap-4">
          {/* GAUCHE : Bouton mobile + Mot "UI" + Menu SectionTracker */}
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <button
              type="button"
              className="md:hidden p-2 -ml-2 rounded-lg text-foreground/70 hover:text-foreground hover:bg-accent transition-colors shrink-0"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 shrink-0 group cursor-pointer"
              title="Retour en haut"
            >
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Edwardo Ignace
              </span>
            </button>

            {/* Séparateur vertical subtil */}
            <span
              className="hidden md:block h-5 w-px bg-border/70 shrink-0"
              aria-hidden="true"
            />

            {/* Menu SectionTracker collé à gauche juste après "UI" */}
            <nav
              className="hidden md:flex items-center"
              aria-label="Navigation principale"
            >
              <SectionTracker sections={SECTIONS} click={handleLinkClick} />
            </nav>
          </div>

          {/* DROITE : Thèmes et modes tout à droite */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-auto">
            <ThemeSwitcher />
            <ModeRoundedSwitcher />
          </div>
        </div>

        {/* Menu Mobile (s'ouvre sous la barre à gauche) */}
        <AnimatePresence initial={false}>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden border-t border-border/50"
            >
              <div className="px-4 py-4">
                <SectionTracker sections={SECTIONS} click={handleLinkClick} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </header>
  );
}
