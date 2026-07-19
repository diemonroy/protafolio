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
      more: "Ver proyecto",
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
        labels: { responsibilities: "Responsabilidades", achievements: "Logros", tools: "Tecnologías", extra: "Información adicional" },
        expItems: [
          {
            role: "Diseñadora UX/UI",
            company: "Freelance",
            period: "May 2026 — Jun 2026",
            responsibilities: [
              "Definí la arquitectura de información y los flujos del MVP.",
              "Diseñé wireframes, prototipos y mockups en Figma, aplicando y escalando el design system.",
              "Validé soluciones junto a equipos de negocio, UX y desarrollo para asegurar su viabilidad técnica antes del handoff.",
            ],
            achievements: [],
            tools: ["Figma"],
            extra: "",
          },
          {
            role: "Diseñadora UX/UI",
            company: "Grupo Digital Bank",
            period: "Nov 2024 — Feb 2026",
            responsibilities: [
              "Definí journeys y flujos de interacción end-to-end, para productos fintech web y mobile, priorizando claridad y eficiencia.",
              "Conduje investigación y testeo con usuarios para validar e iterar.",
              "Diseñé prototipos hi-fi alineados a necesidades de negocio y usuario.",
              "Creé design systems consistentes con la identidad de marca del cliente.",
              "Colaboré con equipos multidisciplinarios en entornos Agile.",
            ],
            achievements: [],
            tools: ["Figma", "Maze", "Jira", "Miro"],
            extra: "",
          },
          {
            role: "Diseñadora UX/UI",
            company: "Grupo Fesa S.A",
            period: "Oct 2024 — Dic 2024",
            responsibilities: [
              "Definí arquitectura de información de módulos faltantes.",
              "Diseñé flujos y prototipos aplicando y escalando el design system.",
              "Coordiné con stakeholders y desarrollo para asegurar viabilidad técnica antes del handoff.",
            ],
            achievements: [],
            tools: ["Figma"],
            extra: "",
          },
          {
            role: "Diseñadora",
            company: "Banco de Bogotá",
            period: "Ago 2023 — Ago 2024",
            responsibilities: [
              "Rediseñé flujos para mejorar la eficiencia en procesos operativos.",
              "Optimicé interfaces existentes a partir de principios de usabilidad y feedback de usuarios.",
              "Gestioné las comunicaciones y rediseño de la plataforma web interna.",
            ],
            achievements: [],
            tools: ["Figma", "Adobe XD"],
            extra: "",
          },
        ],
        eduItems: [
          { role: "Certificado Google UX Design", company: "Google", period: "2025", desc: "" },
          { role: "Profesional Diseño Industrial", company: "Universidad Nacional de Colombia", period: "2025", desc: "" },
        ],
        skillItems: [
          "Definición de producto", "Análisis de datos", "Investigación UX", "Arquitectura de información",
          "UX flows", "Wireframes", "Prototipado hi-fi", "Design Systems", "Testeos de usabilidad"
        ],
        toolItems: [
          "Figma", "Sketch", "Adobe XD", "Photoshop", "Illustrator", "InDesign",
          "Maze", "Jira", "Miro", "Hotjar",
          "Lovable", "Gemini", "ChatGPT", "Antigravity", "Claude"
        ],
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
      email: "vahernandezb.es@gmail.com",
      linkedin: "LinkedIn",
      phone: "+34 641 11 44 81",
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
      more: "See project",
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
        labels: { responsibilities: "Responsibilities", achievements: "Achievements", tools: "Tools", extra: "Additional info" },
        expItems: [
          {
            role: "UX/UI Designer",
            company: "Freelance",
            period: "May 2026 — Jun 2026",
            responsibilities: [
              "Defined information architecture and end-to-end user flows for a fintech MVP.",
              "Designed wireframes, interactive prototypes, and high-fidelity interfaces in Figma using a scalable design system.",
              "Worked closely with stakeholders and engineers to ensure design feasibility and a smooth development handoff.",
            ],
            achievements: [],
            tools: ["Figma"],
            extra: "",
          },
          {
            role: "UX/UI Designer",
            company: "Grupo Digital Bank",
            period: "Nov 2024 — Feb 2026",
            responsibilities: [
              "Defined end-to-end interaction journeys and flows for fintech web and mobile products, prioritising clarity and efficiency at every user decision point.",
              "Conducted user research and testing to validate and iterate.",
              "Designed hi-fi prototypes aligned to business and user needs.",
              "Created consistent design systems aligned with the client's brand identity.",
              "Collaborated with cross-functional teams in Agile environments.",
            ],
            achievements: [],
            tools: ["Figma", "Maze", "Jira", "Miro"],
            extra: "",
          },
          {
            role: "UX/UI Designer",
            company: "Grupo Fesa S.A",
            period: "Oct 2024 — Dec 2024",
            responsibilities: [
              "Defined the information architecture of missing modules.",
              "Designed flows and prototypes applying and scaling the design system.",
              "Coordinated with stakeholders and development to ensure technical feasibility before handoff.",
            ],
            achievements: [],
            tools: ["Figma"],
            extra: "",
          },
          {
            role: "Designer",
            company: "Banco de Bogotá",
            period: "Aug 2023 — Aug 2024",
            responsibilities: [
              "Redesigned flows to improve efficiency in operational processes.",
              "Optimised existing interfaces based on usability principles and user feedback.",
              "Managed communications and redesign of the internal web platform.",
            ],
            achievements: [],
            tools: ["Figma", "Adobe XD"],
            extra: "",
          },
        ],
        eduItems: [
          { role: "Google UX Design Certificate", company: "Google", period: "2025", desc: "" },
          { role: "B.Sc. Industrial Design", company: "Universidad Nacional de Colombia", period: "2025", desc: "" },
        ],
        skillItems: [
          "Product definition", "Data analysis", "UX research", "Information architecture",
          "UX flows", "Wireframes", "Hi-fi prototyping", "Design Systems", "Usability testing"
        ],
        toolItems: [
          "Figma", "Sketch", "Adobe XD", "Photoshop", "Illustrator", "InDesign",
          "Maze", "Jira", "Miro", "Hotjar",
          "Lovable", "Gemini", "ChatGPT", "Antigravity", "Claude"
        ],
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
      email: "vahernandezb.es@gmail.com",
      linkedin: "LinkedIn",
      phone: "+34 641 11 44 81",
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
