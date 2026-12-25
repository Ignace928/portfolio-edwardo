"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardTitle, CardDescription, CardFooter, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { LettersPullUp } from "./LetterPullup";
import { ProjectCard } from "./ProjectCard";
import { projets } from "@/core/data";
import { ArrowRight, Github, ExternalLink, Code, Database, Layers } from "lucide-react";
import { ImageLightbox } from "./ImageLightbox";

export function ExperienceSection() {
  const allProjects = [
    ...projets,
    {
      slug: "my-ref",
      title: "My Ref — Plateforme de référence",
      detail: "Application fullstack (Next.js + Electron) avec système RBAC, SQLite, architecture moderne. En cours de développement.",
      images: ["/ref_inscription.png", "/ref-playground.png", "/ref-todo.png", "/ref_map.png"],
    },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start pt-20 pb-20 px-4 md:px-8 lg:px-12" id="experience">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Section header */}
      <motion.div
        className="w-full max-w-5xl mx-auto mb-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="sticky top-16 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 backdrop-blur-sm">
          <Code className="w-4 h-4" />
          <span>Expériences & projets</span>
        </div>
        <LettersPullUp text="Projets réalisés" className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground" />
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Une sélection de projets concrets : applications web, desktop, architectures microservices et plateformes BI
        </p>
      </motion.div>

      {/* Projects grid */}
      <div className="w-full max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {allProjects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <ProjectCard
                title={project.title}
                detail={project.detail}
                images={project.images}
                footer={
                  <div className="flex items-center gap-3 w-full pt-4 border-t border-border/50">
                    
                  </div>
                }
              />
            </motion.div>
          ))}
        </div>

        {/* CTA for more projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: allProjects.length * 0.1 + 0.2 }}
          className="mt-10 text-center"
        >
          <Button variant="ghost" size="lg" asChild>
            <a
              href="https://github.com/Ignace928"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              <Github className="w-4 h-4" />
              Voir tous les projets sur GitHub
              <ArrowRight className="w-4 h-4" />
            </a>
          </Button>
        </motion.div>
      </div>
      <ImageLightbox/>
    </section>
  );
}