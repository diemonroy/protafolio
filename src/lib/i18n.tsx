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
        {
          key: "superapp",
          size: "large",
          cat: "Fintech · Mobile",
          title: "Superapp",
          desc: "Diseño de una app financiera para centralizar cuentas, gestionar finanzas y simplificar la toma de decisiones.",
          challenge: "¿Cómo construir claridad en un ecosistema financiero de alta complejidad? El desafío era diseñar una plataforma donde múltiples servicios convivieran sin fricción, algo que el mercado colombiano aún no tenía.",
          role: [
            "Conduje investigación y entrevistas con usuarios para entender el contexto real de uso.",
            "Definí la arquitectura de información y los flujos de interacción priorizando la reducción de fricción.",
            "Diseñé el sistema visual alineado a la marca del cliente y llevé el producto de wireframes a prototipo de alta fidelidad.",
            "Validé el MVP con usuarios reales e iteré a partir de los hallazgos.",
          ],
          outcome: "MVP validado con usuarios que permitió centralizar múltiples servicios financieros en una sola experiencia clara y navegable, reduciendo la complejidad percibida y facilitando la gestión financiera mediante una interfaz que reduce la curva de aprendizaje.",
        },
        {
          key: "athena",
          size: "medium",
          cat: "AI · Enterprise",
          title: "Athena",
          desc: "Rediseño de una plataforma de inteligencia artificial para optimizar la gestión de procesos empresariales.",
          challenge: "Transformar un producto desarrollado sin criterios de UX en una herramienta comprensible y usable, abordando problemas estructurales de navegación, interacción y entendimiento de los procesos.",
          role: [
            "Realicé la evaluación heurística y conduje sesiones de testeo para identificar los problemas de raíz.",
            "A partir de los hallazgos, rediseñé la arquitectura de interacción completa y construí un nuevo sistema de diseño, más limpio, más guiado.",
            "Desarrollé el copy UX, los wireframes y los prototipos.",
            "Documenté los lineamientos visuales y de experiencia para el equipo de desarrollo.",
          ],
          outcome: "Rediseño integral que convirtió una herramienta compleja en un sistema más claro y estructurado, mejorando la comprensión de los procesos, la interacción con la inteligencia artificial y la toma de decisiones de los usuarios.",
        },
        {
          key: "drimtim",
          size: "medium",
          cat: "HRTech · Web",
          title: "Drimtim",
          desc: "Optimización de una plataforma ERP para una empresa de outsourcing y administración de talento humano.",
          challenge: "Mejorar la experiencia de una herramienta interna utilizada por distintos perfiles, asegurando coherencia en un sistema de diseño existente e integrando nuevas funcionalidades sin generar fricción.",
          role: [
            "Apliqué y extendí el sistema de diseño existente, diseñando nuevas secciones y flujos.",
            "Trabajé en wireframes y prototipos, colaborando estrechamente con desarrollo para asegurar viabilidad técnica y consistencia en la implementación.",
          ],
          outcome: "Mejora en la navegación y estructura de la plataforma, permitiendo una ejecución más eficiente de tareas y una experiencia más consistente entre diferentes perfiles de usuario.",
        },
        {
          key: "cubo",
          size: "large",
          cat: "Fintech · SaaS B2B",
          title: "CUBO",
          desc: "Diseño de una plataforma B2B para centralizar y optimizar la gestión de pagos de nómina y proveedores.",
          challenge: "Simplificar una operación crítica y altamente operativa, integrando en una sola plataforma la gestión de pagos con trazabilidad completa y control en tiempo real.",
          role: [
            "Contribuí al diseño de la experiencia de usuario definiendo arquitectura de información y flujos.",
            "Desarrollé wireframes y prototipos de alta fidelidad aplicando el sistema de diseño del cliente.",
            "Participé en sesiones de testeo con usuarios e iteré la solución a partir de los hallazgos.",
            "Documenté la experiencia mediante historias de usuario y manuales, trabajando en colaboración con equipos multidisciplinarios.",
          ],
          outcome: "Experiencia optimizada que mejoró la claridad en la gestión de pagos, redujo errores operativos y aumentó el control y la trazabilidad para los equipos financieros.",
        },
      ],
      overlay: {
        close: "Cerrar",
        challenge: "Reto",
        role: "Mi rol",
        outcome: "Resultado",
        confidentialityLabel: "Nota de confidencialidad",
        confidentiality: "Este portafolio incluye proyectos bajo acuerdos de confidencialidad. Las pantallas mostradas son representativas del proceso y no exponen datos sensibles de los clientes.",
      },
    },
    about: {
      eyebrow: "Sobre mí",
      title: "Diseño con intención.",
      p1: "Soy diseñadora de producto con enfoque en UX/UI. Antes de diseñar, necesito entender el problema, el contexto y a quién afecta realmente.",
      p2: "Trabajo en la intersección entre investigación, arquitectura e interacción para construir productos con una propuesta de valor clara, funcionales y pensados para su contexto real de uso. Me interesa diseñar experiencias que reduzcan complejidad, faciliten la toma de decisiones y generen valor tanto para el usuario como para el negocio.",
      p3: "Tengo experiencia colaborando con equipos multidisciplinarios en productos digitales B2B y B2C, participando desde research y definición de flujos hasta prototipado, sistemas de diseño y validación con usuarios. Disfruto trabajar de forma colaborativa, iterar rápido y convertir problemas complejos en soluciones utilizables, escalables y visualmente coherentes.",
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
      more: "See case",
      items: [
        {
          key: "superapp",
          size: "large",
          cat: "Fintech · Mobile",
          title: "Superapp",
          desc: "Design of a financial app to centralize accounts and simplify money management.",
          challenge: "Designing a platform where multiple financial services coexist without friction, bringing clarity to a highly complex ecosystem.",
          role: [
            "Led user research and interviews to understand real usage contexts.",
            "Defined information architecture and user flows focused on reducing friction.",
            "Designed the visual system aligned with the client's brand and developed the product from wireframes to high-fidelity prototype.",
            "Validated the MVP with users and iterated based on insights.",
          ],
          outcome: "Validated MVP that centralized multiple financial services into a single experience, reducing perceived complexity and enabling easier financial management with minimal learning curve.",
        },
        {
          key: "athena",
          size: "medium",
          cat: "AI · Enterprise",
          title: "Athena",
          desc: "Redesign of an AI-powered platform to improve enterprise process management.",
          challenge: "Transforming a technically-driven product with no UX foundation into a usable and understandable tool.",
          role: [
            "Conducted heuristic evaluation and usability testing to identify core issues.",
            "Led the redesign of the interaction architecture and built a new, clearer design system.",
            "Developed UX writing, wireframes, and prototypes.",
            "Documented design guidelines for development teams.",
          ],
          outcome: "End-to-end redesign that improved usability, clarified complex processes, and enhanced decision-making within the platform.",
        },
        {
          key: "drimtim",
          size: "medium",
          cat: "HRTech · Web",
          title: "Drimtim",
          desc: "Optimization of an ERP platform to improve navigation and operational efficiency.",
          challenge: "Enhancing a multi-user internal tool while maintaining consistency within an existing design system.",
          role: [
            "Extended the design system and designed new flows and sections.",
            "Developed wireframes and prototypes, collaborating closely with developers to ensure feasibility and consistency.",
          ],
          outcome: "Improved navigation and structure, enabling more efficient task execution and a more consistent experience across user roles.",
        },
        {
          key: "cubo",
          size: "large",
          cat: "Fintech · B2B SaaS",
          title: "CUBO",
          desc: "Design of a B2B platform to centralize and optimize payroll and supplier payments.",
          challenge: "Simplifying a critical, operational-heavy process while ensuring full traceability and real-time control.",
          role: [
            "Contributed to UX design by defining information architecture and user flows.",
            "Created wireframes and high-fidelity prototypes aligned with the existing design system.",
            "Participated in user testing and iterated based on insights.",
            "Documented the product through user stories and guides in collaboration with cross-functional teams.",
          ],
          outcome: "Improved clarity in payment management, reduced operational errors, and increased control and traceability for financial teams.",
        },
      ],
      overlay: {
        close: "Close",
        challenge: "Challenge",
        role: "My role",
        outcome: "Outcome",
        confidentialityLabel: "Confidentiality note",
        confidentiality: "This portfolio includes projects under confidentiality agreements. The screens shown represent the design process and do not expose sensitive client information.",
      },
    },
    about: {
      eyebrow: "About",
      title: "Design with intention.",
      p1: "I'm a product designer focused on UX/UI. Before designing, I take the time to understand the problem, the context, and the people affected.",
      p2: "I work at the intersection of research, structure, and interaction to build products with clear value, functional products designed for real-world use. I'm especially interested in reducing complexity, improving decision-making, and creating experiences that generate value for both users and businesses.",
      p3: "I've collaborated with cross-functional teams across B2B and B2C digital products, contributing from research and user flows to prototyping, design systems, and usability validation. I enjoy working collaboratively, iterating quickly, and turning complex problems into scalable and intuitive solutions.",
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
