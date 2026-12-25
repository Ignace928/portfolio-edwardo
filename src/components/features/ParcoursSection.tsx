"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardTitle } from "../ui/card";
import { LettersPullUp } from "./LetterPullup";
import { CalendarDaysIcon, Award, GraduationCap } from "lucide-react";
import { formations } from "@/core/data";

export function ParcoursSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start pt-20 pb-20 px-4 md:px-8 lg:px-12" id="parcours">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Section header */}
      <motion.div
        className="w-full max-w-3xl mx-auto mb-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="sticky top-16 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 backdrop-blur-sm">
          <GraduationCap className="w-4 h-4" />
          <span>Parcours académique</span>
        </div>
        <LettersPullUp text="Formations & diplômes" className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground" />
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Un parcours d'excellence en génie logiciel et bases de données à l'ENI Fianarantsoa
        </p>
      </motion.div>

      {/* Timeline */}
      <div className="relative w-full max-w-3xl">
        {/* Vertical line */}
        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/30 via-primary/10 to-transparent" />

        <div className="space-y-8">
          {formations.map((formation, index) => (
            <motion.div
              key={formation.date}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative pl-16 md:pl-20"
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-6 top-2 w-4 h-4 md:w-5 md:h-5 rounded-full bg-primary border-4 border-background shadow-[0_0_0_4px_rgb(34_197_94/0.2)] z-10" />

              {/* Card */}
              <Card className="bg-card/60 backdrop-blur-sm border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <CardContent className="p-5 md:p-6">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 p-2.5 rounded-xl bg-primary/10 text-primary">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                        <CardTitle className="text-lg md:text-xl font-semibold text-foreground">
                          {formation.details.split(",")[0] || formation.details.substring(0, 60)}
                        </CardTitle>
                        <span className="shrink-0 px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full whitespace-nowrap">
                          {formation.date}
                        </span>
                      </div>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed line-clamp-3">
                        {formation.details}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}