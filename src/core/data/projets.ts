import type { Projet } from "@/core/types";

export const projets: Projet[] = [
  {
    slug: "gestion-des-inscriptions",
    title: "Gestion des inscriptions",
    detail:
      "Conception (Merise) et réalisation d’une application web pour informatiser le processus d’inscription",
    images: ["/Classe.png", "/Eleve.png", "/Frais.png"],
  },
  {
    slug: "application-desktop-sis-lbe",
    title: "Application desktop (remake du SIS LBE)",
    detail:
      "Remake du gestion des inscriptions en Application desktop avec Nextron (electron + Nextjs) avec un système de gestion de bases de données sqlite, RBAC et une interface moderne et intuitive",
    images: [
      "/page_classe.png",
      "/accueil.png",
      "/rbac.png",
      "/sgbd_lbe.png",
      "/login_lbe.png",
    ],
  },
  {
    slug: "plateforme-bi-microservices",
    title: "Plateforme BI",
    detail:
      "Conception et réalisation d'une architecture microservice de plateforme de données et un outil BI",
    images: ["/Menu.png", "/Exploration.png", "/Framework.PNG"],
  },
];
