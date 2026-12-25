"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLightboxStore } from "@/store/useLightBoxStores";

export function ImageLightbox() {
  const {
    isOpen,
    title,
    images,
    currentIndex,
    closeLightbox,
    nextImage,
    prevImage,
    setIndex,
  } = useLightboxStore();

  // Navigation clavier & blocage du scroll arrière-plan
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeLightbox, nextImage, prevImage]);

  return (
    <AnimatePresence>
      {isOpen && images.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8"
        >
          {/* Barre supérieure : Titre + Compteur + Fermer */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-6xl flex items-center justify-between text-white mb-4"
          >
            <div>
              <h3 className="text-base md:text-lg font-semibold">{title}</h3>
              <p className="text-xs text-white/60">
                Image {currentIndex + 1} sur {images.length}
              </p>
            </div>
            <button
              onClick={closeLightbox}
              aria-label="Fermer la vue plein écran"
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Conteneur principal de l'image */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl flex-1 max-h-[75vh] flex items-center justify-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={images[currentIndex]}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.2 }}
                className="relative w-full h-full"
              >
                <Image
                  src={images[currentIndex]}
                  alt={`${title} - Capture ${currentIndex + 1}`}
                  fill
                  className="object-contain select-none"
                  sizes="100vw"
                  priority
                />
              </motion.div>
            </AnimatePresence>

            {/* Boutons Précédent / Suivant */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  aria-label="Image précédente"
                  className="absolute left-2 md:left-4 p-3 rounded-full bg-black/60 text-white border border-white/15 hover:bg-black/80 transition-all"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  aria-label="Image suivante"
                  className="absolute right-2 md:right-4 p-3 rounded-full bg-black/60 text-white border border-white/15 hover:bg-black/80 transition-all"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Miniatures en bas */}
          {images.length > 1 && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 flex items-center gap-2 overflow-x-auto max-w-full py-1"
            >
              {images.map((img, idx) => (
                <button
                  key={img}
                  onClick={() => setIndex(idx)}
                  className={`relative w-16 h-11 rounded-md overflow-hidden border-2 shrink-0 transition-all ${
                    idx === currentIndex
                      ? "border-primary scale-105 opacity-100"
                      : "border-transparent opacity-50 hover:opacity-80"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`Miniature ${idx + 1}`}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
