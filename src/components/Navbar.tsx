import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import logo from "@/assets/logo.png";

const sections = ["home", "projects", "about", "how"] as const;

export function Navbar() {
  const { lang, setLang, t } = useI18n();
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      let current = "home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    { id: "home", label: t.nav.home },
    { id: "projects", label: t.nav.projects },
    { id: "about", label: t.nav.about },
    { id: "how", label: t.nav.how },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-4 inset-x-0 z-50 flex justify-center px-4"
    >
      <nav className="glass rounded-full px-3 py-2 flex items-center gap-2 md:gap-4 max-w-[min(960px,100%)]">
        <a href="#home" className="flex items-center pl-2 pr-1">
          <img src={logo} alt="VH" className="h-7 w-auto" />
        </a>
        <ul className="hidden md:flex items-center gap-1 mx-2">
          {items.map((it) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                className="relative px-3 py-2 text-sm rounded-full text-secondary-dark hover:text-white transition"
              >
                {it.label}
                {active === it.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-brand"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden sm:flex items-center text-xs glass rounded-full p-0.5">
            <button
              onClick={() => setLang("es")}
              className={`px-2 py-1 rounded-full transition ${lang === "es" ? "bg-white/15 text-white" : "text-secondary-dark"}`}
              aria-pressed={lang === "es"}
            >ES</button>
            <button
              onClick={() => setLang("en")}
              className={`px-2 py-1 rounded-full transition ${lang === "en" ? "bg-white/15 text-white" : "text-secondary-dark"}`}
              aria-pressed={lang === "en"}
            >EN</button>
          </div>
          <a
            href="#contact"
            className="bg-gradient-brand text-white text-sm font-medium px-4 py-2 rounded-full hover:opacity-90 transition"
          >
            {t.nav.cta}
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
