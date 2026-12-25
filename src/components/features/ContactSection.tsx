"use client";

import { motion } from "framer-motion";
import { Card, CardTitle, CardContent } from "../ui/card";
import { LettersPullUp } from "./LetterPullup";
import { ContactMe } from "./ContactMe";
import { Mail, MapPin, Phone, Github, Linkedin } from "lucide-react";

const contactInfo = [
  { icon: Mail, label: "Email", value: "edwardoignace74@gmail.com", href: "mailto:edwardoignace74@gmail.com" },
  { icon: MapPin, label: "Localisation", value: "Lot II C 58 Ter A Ankadinandrina ANTANANARIVO", href: "" },
  { icon: Phone, label: "Téléphone", value: "+261 38 46 093 55", href: "tel:+261384609355" },
  { icon: Github, label: "GitHub", value: "Ignace928", href: "https://github.com/Ignace928" },
];

export function ContactSection() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{
        opacity: [0, 1],
        transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
      }}
      viewport={{ once: true, margin: "-100px" }}
      className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-20 px-4 md:px-8 lg:px-12"
      id="contact"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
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
          <Mail className="w-4 h-4" />
          <span>Me contacter</span>
        </div>
        <LettersPullUp text="Contact" className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground" />
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Vous avez un projet en tête ? Une opportunité à me proposer ? N'hésitez pas à m'écrire.
        </p>
      </motion.div>

      {/* Contact layout */}
      <div className="w-full max-w-5xl grid lg:grid-cols-3 gap-8">
        {/* Contact info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="lg:col-span-1"
        >
          <Card className="h-full bg-card/60 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300">
            <CardContent className="p-6 h-full">
              <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                Coordonnées
              </h3>
              <div className="space-y-5">
                {contactInfo.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.4 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-accent/30 hover:bg-accent/50 transition-colors"
                  >
                    <div className="shrink-0 p-2.5 rounded-xl bg-primary/10 text-primary">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-muted-foreground/70 uppercase tracking-wide mb-1">
                        {item.label}
                      </p>
                      <a
                        href={item.href}
                        className="text-sm text-foreground hover:text-primary transition-colors break-all"
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {item.value}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="lg:col-span-2"
        >
          <Card className="bg-card/60 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 overflow-hidden">
            <CardContent className="p-6 md:p-8">
              <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                Envoyer un message
              </h3>
              <ContactMe />
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.section>
  );
}