"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardTitle } from "../ui/card";
import { LettersPullUp } from "./LetterPullup";
import { MyStackCard } from "./MyStackCard";
import { SendButton } from "./SendMotion";
import { skills } from "@/core/data";
import { Download, Sparkles, Layers, Code, Database, Server, Globe } from "lucide-react";
import { InteractiveMarquee, SuperMarquee } from "./CoolMarquee";

// const skillIcons: Record<string, React.ComponentType<{ className?: string }>> = {
//   "JavaScript / TypeScript": Code,
//   "Node.js": Server,
//   "React": Code,
//   "Next.js": Globe,
//   "Tailwind CSS": Sparkles,
//   "Bootstrap": Sparkles,
//   "Docker": Layers,
//   "Cube.js": Database,
//   "Python": Code,
//   "C++": Code,
//   "Java": Code,
// };

export function StackSection() {
  const categories = [
    { name: "Frontend & Mobile", skills: skills.filter(s => ["JavaScript / TypeScript", "React", "Next.js", "Tailwind CSS", "Bootstrap"].includes(s.tech)) },
    { name: "Backend & DevOps", skills: skills.filter(s => ["Node.js", "Docker", "Python", "Java", "C++"].includes(s.tech)) },
    { name: "Data & BI", skills: skills.filter(s => ["Cube.js"].includes(s.tech)) },
  ].filter(c => c.skills.length > 0);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start pt-20 pb-20 px-4 md:px-8 lg:px-12" id="stack">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-primary/5 rounded-full" />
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
          <Sparkles className="w-4 h-4" />
          <span>Compétences techniques</span>
        </div>
        <LettersPullUp text="Mon Stack" className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-foreground" />
        <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
          Technologies maîtrisées pour concevoir, développer et déployer des solutions robustes et scalables
        </p>
      </motion.div>

      {/* Skills by category */}
      <div className="w-full max-w-5xl">
        <div className="space-y-10">
          {categories.map((category, catIndex) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: catIndex * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <h3 className="text-lg font-semibold text-foreground/80 mb-6 flex items-center gap-2 pb-3 border-b border-border/50">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {category.name}
                </h3>

                {category.skills.length < 2 ? (
                  <div className="w-full sm:w-[300px]">
                    <MyStackCard stack={category.skills[0]} />
                  </div>
                ) : (
                  <InteractiveMarquee
                    duration={30}
                    direction={catIndex % 2 === 0 ? "left" : "right"}
                    pauseOnHover
                  >
                    {category.skills.map((skill) => (
                      <div key={skill.tech} className="w-[260px] sm:w-[300px] shrink-0">
                        <MyStackCard stack={skill} />
                      </div>
                    ))}
                  </InteractiveMarquee>
                )}
              </motion.div>
            ))}

        </div>

        {/* Download CV */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: categories.length * 0.15 + 0.3 }}
          className="mt-12 text-center"
        >
          <a href="/IgnaceCV.pdf" download="Edwardo-Ignace-CV.pdf">
            <SendButton />
          </a>
          <p className="mt-3 text-sm text-muted-foreground/70">Télécharger mon CV (PDF)</p>
        </motion.div>
      </div>
    </section>
  );
}