import { AboutSectionData, HowSectionData, FooterData } from "@/types/profile";

export const aboutEs: AboutSectionData = {
  eyebrow: "Sobre mí",
  title: "Diseño con intención.",
  p1: "Soy diseñadora de producto con enfoque en UX/UI. Antes de diseñar, necesito entender el problema, el contexto y a quién afecta realmente.",
  p2: "Trabajo en la intersección entre investigación, arquitectura e interacción para construir productos con una propuesta de valor clara, funcionales y pensados para su contexto real de uso. Me interesa diseñar experiencias que reduzcan complejidad, faciliten la toma de decisiones y generen valor tanto para el usuario como para el negocio.",
  p3: "Tengo experiencia colaborando con equipos multidisciplinarios en productos digitales B2B y B2C, participando desde research y definición de flujos hasta prototipado, sistemas de diseño y validación con usuarios. Disfruto trabajar de forma colaborativa, iterar rápido y convertir problemas complejos en soluciones utilizables, escalables y visualmente coherentes.",
  tabs: {
    exp: "Experiencia",
    edu: "Estudios",
    skills: "Habilidades",
    tools: "Herramientas",
    labels: {
      responsibilities: "Responsabilidades",
      achievements: "Logros",
      tools: "Tecnologías",
      extra: "Información adicional",
    },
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
      },
    ],
    eduItems: [
      { role: "Certificado Google UX Design", company: "Google", period: "2025", desc: "" },
      { role: "Profesional Diseño Industrial", company: "Universidad Nacional de Colombia", period: "2025", desc: "" },
    ],
    skillItems: [
      "Definición de producto",
      "Análisis de datos",
      "Investigación UX",
      "Arquitectura de información",
      "UX flows",
      "Wireframes",
      "Prototipado hi-fi",
      "Design Systems",
      "Testeos de usabilidad",
    ],
    toolItems: [
      "Figma",
      "Sketch",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Maze",
      "Jira",
      "Miro",
      "Hotjar",
      "Lovable",
      "Gemini",
      "ChatGPT",
      "Antigravity",
      "Claude",
    ],
  },
};

export const howEs: HowSectionData = {
  eyebrow: "Cómo trabajo",
  title: "Tres principios.",
  items: [
    { title: "Entender antes de diseñar", desc: "Investigación, contexto y conversación con personas reales antes de tocar Figma." },
    { title: "Diseñar para generar valor", desc: "Decisiones alineadas con el negocio, el usuario y la viabilidad técnica." },
    { title: "Construir para escalar", desc: "Sistemas que el equipo puede mantener y evolucionar sin fricción." },
  ],
};

export const footerEs: FooterData = {
  title: "¿Tienes un proyecto en mente?",
  titleAccent: "Hablemos.",
  sub: "Disponible para proyectos freelance y posiciones remotas.",
  email: "vahernandezb.es@gmail.com",
  linkedin: "LinkedIn",
  phone: "+34 641 11 44 81",
  rights: "Todos los derechos reservados.",
};
