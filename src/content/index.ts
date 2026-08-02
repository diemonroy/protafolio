import { projectsEs } from "./es/projects";
import { aboutEs, howEs, footerEs } from "./es/profile";
import { projectsEn } from "./en/projects";
import { aboutEn, howEn, footerEn } from "./en/profile";

export const dictionary = {
  es: {
    nav: { home: "Inicio", projects: "Proyectos", about: "Sobre mí", how: "Cómo trabajo", cta: "Hablemos" },
    hero: {
      role: "Diseñadora de producto · UX/UI",
      name: "Valentina Hernández",
      taglinePrefix: "Diseño productos que las personas",
      taglineWords: ["comprenden.", "adoptan.", "quieren usar."],
      primary: "Ver proyectos",
      secondary: "Descargar CV",
      scroll: "Scroll",
    },
    quote: { text: "Menos ruido. Más intención." },
    projects: projectsEs,
    about: aboutEs,
    how: howEs,
    footer: footerEs,
  },
  en: {
    nav: { home: "Home", projects: "Projects", about: "About", how: "How I work", cta: "Let's talk" },
    hero: {
      role: "Product Designer · UX/UI",
      name: "Valentina Hernández",
      taglinePrefix: "I design products people",
      taglineWords: ["understand.", "adopt.", "actually use."],
      primary: "See projects",
      secondary: "Download CV",
      scroll: "Scroll",
    },
    quote: { text: "Less noise. More intention." },
    projects: projectsEn,
    about: aboutEn,
    how: howEn,
    footer: footerEn,
  },
};
