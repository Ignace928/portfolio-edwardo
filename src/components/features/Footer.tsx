"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ExternalLink, Heart } from "lucide-react";
import { writer } from "@/app/layout";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      className="relative w-full px-4 md:px-8 lg:px-12 py-10 border-t border-border/50"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Brand & Copyright */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
            <span className={`text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent ${writer.className}`}>
              EI
            </span>
            <p className="text-sm text-muted-foreground/70">
              © {currentYear} Edwardo Ignace. Tous droits réservés.
            </p>
            <p className="text-xs text-muted-foreground/50 flex items-center gap-1.5 justify-center md:justify-start">
              <Heart className="w-3.5 h-3.5 text-red-500" aria-hidden="true" />
              Construit avec passion à Madagascar
            </p>
          </div>

          {/* Right: Social links */}
          <div className="flex items-center justify-center md:justify-end gap-3">
            <a
              href="https://github.com/Ignace928"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2.5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 text-muted-foreground/60 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            {/* <a
              href="https://linkedin.com/in/edwardo-ignace"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-2.5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 text-muted-foreground/60 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a> */}
            <a
              href="mailto:edwardoignace74@gmail.com"
              className="group p-2.5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 text-muted-foreground/60 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <Link
              href="/tools"
              className="group inline-flex items-center justify-center p-2.5 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 text-muted-foreground/60 hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
              aria-label="Outils en ligne"
            >
              {/* Votre icône ou texte ici */}
              <ExternalLink className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

        {/* Bottom note */}
        <p className="text-xs text-center text-muted-foreground/50">
          Développé avec Next.js 15, React 19, Tailwind CSS v4 & Framer Motion
          <br />
          Hébergé sur Netlify • Open source sur GitHub
        </p>
      </div>
    </motion.footer>
  );
}