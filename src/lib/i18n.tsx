import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "es" | "en";
type Dict = Record<string, any>;

const dict: Record<Lang, Dict> = {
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
    projects: {
      eyebrow: "Proyectos seleccionados",
      title: "Trabajo reciente",
      desc: "Una muestra de productos en los que he trabajado, con foco en investigación, sistema y resultado.",
      more: "Ver caso",
      items: [
        { cat: "Fintech · UX", title: "Onboarding bancario", desc: "Rediseño del flujo de alta para reducir la fricción en los primeros 60 segundos." },
        { cat: "SaaS · UI System", title: "Design system B2B", desc: "Sistema escalable que unificó 4 productos y aceleró el delivery." },
        { cat: "E-commerce · UX", title: "Checkout móvil", desc: "Optimización del checkout que aumentó la conversión en mobile." },
        { cat: "Healthtech · UX/UI", title: "Plataforma de pacientes", desc: "Experiencia clara y empática para gestionar tratamientos médicos." },
      ],
      overlay: {
        close: "Cerrar",
        summaryLabel: "Resumen",
        challenge: "Reto", role: "Mi rol", result: "Resultado", process: "Proceso",
        body: {
          summary: "Producto digital que necesitaba reducir la fricción de uso y mejorar la conversión sin perder identidad de marca.",
          challenge: "Los usuarios abandonaban el flujo en pasos críticos. La marca pedía elegancia; el negocio pedía velocidad.",
          role: "Lideré la investigación, definí el sistema y entregué los flujos finales junto con el equipo de ingeniería.",
          process: "Entrevistas, mapeo del journey, prototipado en Figma, pruebas con usuarios y handoff iterativo.",
          result: "Conversión arriba, tickets de soporte abajo, y un sistema que el equipo puede mantener sin mí.",
        }
      }
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Diseño con intención.",
      p1: "Soy diseñadora de producto con foco en investigación, sistemas de diseño y experiencias claras. Trabajo cerca del negocio y del equipo de ingeniería para que cada decisión tenga sentido.",
      p2: "He colaborado con startups y empresas en Latinoamérica y Europa diseñando productos que las personas usan a diario.",
      tabs: {
        exp: "Experiencia", edu: "Estudios", skills: "Habilidades", tools: "Herramientas",
        expItems: [
          { role: "Senior Product Designer", company: "Producto · 2023 — hoy", desc: "Liderazgo de diseño para producto B2B." },
          { role: "Product Designer", company: "Fintech · 2021 — 2023", desc: "Diseño end-to-end y design system." },
          { role: "UX/UI Designer", company: "Agencia · 2019 — 2021", desc: "Productos para clientes en LATAM y EU." },
        ],
        eduItems: [
          { role: "Máster en UX Research", company: "2022", desc: "" },
          { role: "Diseño de producto digital", company: "2018", desc: "" },
        ],
        skillItems: ["Investigación de usuario", "Arquitectura de información", "Sistemas de diseño", "Prototipado", "Estrategia de producto", "Accesibilidad"],
        toolItems: ["Figma", "FigJam", "Notion", "Maze", "Linear", "Webflow"],
      }
    },
    how: {
      eyebrow: "Cómo trabajo",
      title: "Tres principios.",
      items: [
        { title: "Entender antes de diseñar", desc: "Investigación, contexto y conversación con personas reales antes de tocar Figma." },
        { title: "Diseñar para generar valor", desc: "Decisiones alineadas con el negocio, el usuario y la viabilidad técnica." },
        { title: "Construir para escalar", desc: "Sistemas que el equipo puede mantener y evolucionar sin fricción." },
      ]
    },
    footer: {
      title: "¿Tienes un proyecto en mente?",
      titleAccent: "Hablemos.",
      sub: "Disponible para proyectos freelance y posiciones remotas.",
      email: "Email", linkedin: "LinkedIn", phone: "Teléfono",
      rights: "Todos los derechos reservados.",
    }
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
    projects: {
      eyebrow: "Selected work",
      title: "Recent projects",
      desc: "A sample of products I've worked on, with focus on research, system and outcome.",
      more: "See case",
      items: [
        { cat: "Fintech · UX", title: "Banking onboarding", desc: "Sign-up flow redesign to reduce friction in the first 60 seconds." },
        { cat: "SaaS · UI System", title: "B2B design system", desc: "Scalable system that unified 4 products and accelerated delivery." },
        { cat: "E-commerce · UX", title: "Mobile checkout", desc: "Checkout optimization that increased mobile conversion." },
        { cat: "Healthtech · UX/UI", title: "Patient platform", desc: "Clear and empathic experience to manage medical treatments." },
      ],
      overlay: {
        close: "Close",
        summaryLabel: "Summary",
        challenge: "Challenge", role: "My role", result: "Result", process: "Process",
        body: {
          summary: "A digital product that needed to reduce friction and improve conversion without losing brand identity.",
          challenge: "Users dropped off at critical steps. The brand asked for elegance; the business asked for speed.",
          role: "I led research, defined the system and delivered the final flows together with the engineering team.",
          process: "Interviews, journey mapping, Figma prototyping, user testing and iterative handoff.",
          result: "Conversion up, support tickets down, and a system the team can maintain without me.",
        }
      }
    },
    about: {
      eyebrow: "About",
      title: "Design with intention.",
      p1: "I'm a product designer focused on research, design systems and clear experiences. I work close to the business and engineering team so every decision makes sense.",
      p2: "I've collaborated with startups and companies in Latin America and Europe, designing products people use every day.",
      tabs: {
        exp: "Experience", edu: "Education", skills: "Skills", tools: "Tools",
        expItems: [
          { role: "Senior Product Designer", company: "Product · 2023 — today", desc: "Design leadership for B2B product." },
          { role: "Product Designer", company: "Fintech · 2021 — 2023", desc: "End-to-end design and design system." },
          { role: "UX/UI Designer", company: "Agency · 2019 — 2021", desc: "Products for clients in LATAM and EU." },
        ],
        eduItems: [
          { role: "MA in UX Research", company: "2022", desc: "" },
          { role: "Digital product design", company: "2018", desc: "" },
        ],
        skillItems: ["User research", "Information architecture", "Design systems", "Prototyping", "Product strategy", "Accessibility"],
        toolItems: ["Figma", "FigJam", "Notion", "Maze", "Linear", "Webflow"],
      }
    },
    how: {
      eyebrow: "How I work",
      title: "Three principles.",
      items: [
        { title: "Understand before designing", desc: "Research, context and conversations with real people before touching Figma." },
        { title: "Design to generate value", desc: "Decisions aligned with business, user and technical feasibility." },
        { title: "Build to scale", desc: "Systems the team can maintain and evolve without friction." },
      ]
    },
    footer: {
      title: "Got a project in mind?",
      titleAccent: "Let's talk.",
      sub: "Available for freelance projects and remote positions.",
      email: "Email", linkedin: "LinkedIn", phone: "Phone",
      rights: "All rights reserved.",
    }
  }
};

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict }>({
  lang: "es", setLang: () => {}, t: dict.es,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");
  useEffect(() => {
    if (typeof navigator !== "undefined") {
      const browser = navigator.language?.toLowerCase().startsWith("en") ? "en" : "es";
      setLang(browser);
    }
  }, []);
  return <Ctx.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
