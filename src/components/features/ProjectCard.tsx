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
import { Github, ExternalLink, Code, Database, Layers, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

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
  return (
    <Card className="w-full md:max-w-[400px] lg:max-w-[800px] flex flex-col overflow-hidden bg-card/60 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 h-full">
      {/* Carousel */}
      {images.length > 0 && (
        <div className="relative w-full aspect-video overflow-hidden bg-muted/50">
          <Carousel className="w-full h-full">
            <CarouselContent>
              {images.map((img, index) => (
                <CarouselItem key={index} className="h-full">
                  <div className="relative w-full h-full">
                    <Image
                      src={img}
                      alt={`${title} - Capture ${index + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-card/80 backdrop-blur-sm border border-border/50 hover:bg-card hover:border-primary/30 transition-all" />
            <CarouselNext className="right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-card/80 backdrop-blur-sm border border-border/50 hover:bg-card hover:border-primary/30 transition-all" />
          </Carousel>

          {/* Image counter */}
          {images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
              {images.map((_, i) => (
                <motion.button
                  key={i}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.05, type: "spring" }}
                  className="w-2 h-2 rounded-full bg-white/50 hover:bg-white transition-colors"
                  aria-label={`Aller à l'image ${i + 1}`}
                />
              ))}
            </div>
          )}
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