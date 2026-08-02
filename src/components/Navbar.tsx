import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import logo from "@/assets/logo.png";

const DARK_SECTIONS = new Set(["home", "projects", "quote", "about", "how", "contact"]);
const sections = ["home", "projects", "quote", "about", "how", "contact"] as const;

export function Navbar() {
  const { lang, setLang, t } = useI18n();
  const [active, setActive] = useState<string>("home");
  const isDarkCtx = DARK_SECTIONS.has(active);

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

  const navBg = isDarkCtx
    ? { background: "rgba(15,15,20,0.72)", border: "1px solid rgba(255,255,255,0.12)" }
    : { background: "rgba(255,255,255,0.85)", border: "1px solid rgba(0,0,0,0.08)" };

  const itemColor = isDarkCtx ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.82)";
  const itemSoft = isDarkCtx ? "rgba(255,255,255,0.65)" : "rgba(0,0,0,0.55)";

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-4 inset-x-0 z-40 flex justify-center px-4"
    >
      <nav
        className="rounded-full px-3 py-2 flex items-center gap-2 md:gap-4 max-w-[min(960px,100%)] transition-colors duration-300"
        style={{ ...navBg, backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)" }}
      >
        <a href="#home" className="flex items-center pl-2 pr-1" aria-label="Inicio">
          <img src={logo} alt="VH" className="h-7 w-auto" style={{ filter: isDarkCtx ? "none" : "invert(1)" }} />
        </a>
        <ul className="hidden md:flex items-center gap-1 mx-2">
          {items.map((it) => {
            const isActive = active === it.id;
            return (
              <li key={it.id}>
                <a
                  href={`#${it.id}`}
                  className="relative px-3 py-2 text-sm rounded-full transition"
                  style={{ color: isActive ? itemColor : itemSoft }}
                >
                  {it.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-brand"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="ml-auto flex items-center gap-2">
          <div
            className="hidden sm:flex items-center text-xs rounded-full p-0.5"
            style={{ background: isDarkCtx ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)" }}
          >
            {(["es", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="px-2 py-1 rounded-full transition"
                style={{
                  background: lang === l ? (isDarkCtx ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.08)") : "transparent",
                  color: lang === l ? itemColor : itemSoft,
                }}
                aria-pressed={lang === l}
              >{l.toUpperCase()}</button>
            ))}
          </div>
          <a
            href="#contact"
            className="btn-primary text-sm font-medium px-4 py-2 rounded-full"
          >
            {t.nav.cta}
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
