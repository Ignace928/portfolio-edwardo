"use client";

import dynamic from "next/dynamic";
import AnimatedProfile from "./AnimatedProfile";
import { HeroSection } from "./HeroSection";
import { StickyNavigation } from "./StickyNavigation";

const ParcoursSection = dynamic(() => import("./ParcoursSection").then((mod) => mod.ParcoursSection), {
  loading: () => <div id="parcours" className="h-64" />,
  ssr: false,
});

const ExperienceSection = dynamic(() => import("./ExperienceSection").then((mod) => mod.ExperienceSection), {
  loading: () => <div id="experience" className="h-64" />,
  ssr: false,
});

const StackSection = dynamic(() => import("./StackSection").then((mod) => mod.StackSection), {
  loading: () => <div id="stack" className="h-64" />,
  ssr: false,
});

const ContactSection = dynamic(() => import("./ContactSection").then((mod) => mod.ContactSection), {
  loading: () => <div id="contact" className="h-64" />,
  ssr: false,
});

const Footer = dynamic(() => import("./Footer").then((mod) => mod.Footer), {
  loading: () => <div className="h-16" />,
  ssr: false,
});

export default function ContainerClient() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen mx-4 md:mx-0">
      <HeroSection />
      <AnimatedProfile />
      {/* Espace de 100vh pour laisser le profil visible seul tout en haut avant de scroller */}
      {/* <div className="h-screen w-full" /> */}
      <StickyNavigation onScrollToSection={scrollToSection} />
      <ParcoursSection />
      <ExperienceSection />
      <StackSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
