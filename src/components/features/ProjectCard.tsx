// components/project/ProjectCard.tsx
"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";

import { motion } from "framer-motion";
import { Github, ExternalLink, Code, Database, Layers, Zap, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLightboxStore } from "@/store/useLightBoxStores";

type ProjectCardProps = {
  title: string;
  detail: string;
  images: string[];
  footer?: React.ReactNode;
};

export function ProjectCard({
  title,
  detail,
  images,
  footer,
}: ProjectCardProps) {
  const openLightbox = useLightboxStore((state) => state.openLightbox);
  return (
    <Card className="w-full md:max-w-[400px] lg:max-w-[800px] flex flex-col overflow-hidden bg-card/60 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 h-full">
      {/* Carousel */}
      {images.length > 0 && (
        <div className="relative w-full aspect-video overflow-hidden bg-muted/50">
          {/* Ajout de "grid" pour propager h-full au wrapper interne overflow-hidden */}
          <Carousel className="w-full h-full grid">
            <CarouselContent className="h-full ml-0">
              {images.map((img, index) => (
                <CarouselItem key={index} className="h-full pl-0">
                  <div
                    onClick={() => openLightbox(title, images, index)}
                    className="group relative w-full h-full cursor-zoom-in"
                  >
                    <Image
                      src={img}
                      alt={`${title} - Capture ${index + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    {/* Indicateur visuel discret au survol */}
                    <div className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-card/80 backdrop-blur-sm border border-border/50 hover:bg-card hover:border-primary/30 transition-all" />
            <CarouselNext className="right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-card/80 backdrop-blur-sm border border-border/50 hover:bg-card hover:border-primary/30 transition-all" />
          </Carousel>
        </div>
      )}


      {/* Content */}
      <div className="flex flex-col flex-1 p-5 md:p-6">
        {/* Header */}
        <CardHeader className="pb-3 space-y-3">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Code className="w-3.5 h-3.5" />
            <span>Fullstack</span>
          </div>
          <CardTitle className="text-lg md:text-xl font-semibold text-foreground leading-tight">
            {title}
          </CardTitle>
        </CardHeader>

        {/* Content */}
        <CardContent className="flex-1 pt-0 pb-4">
          <CardDescription className="text-sm md:text-base leading-relaxed text-muted-foreground/80 line-clamp-4">
            {detail}
          </CardDescription>
        </CardContent>

        {/* Footer */}
        {footer && (
          <CardFooter className="pt-4 pb-0 px-0">
            {footer}
          </CardFooter>
        )}
      </div>
    </Card>
  );
}