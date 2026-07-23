import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { ArrowUpRight, X, Target, User, Sparkles } from "lucide-react";
import coverSuperapp from "@/assets/cover-superapp.png.asset.json";
import coverAthena from "@/assets/cover-athena.jpeg.asset.json";
import coverDrimtim from "@/assets/cover-drimtim.png.asset.json";
import coverCubo from "@/assets/cover-cubo.png.asset.json";

const covers: Record<string, string> = {
  superapp: coverSuperapp.url,
  athena: coverAthena.url,
  drimtim: coverDrimtim.url,
  cubo: coverCubo.url,
};

type ProjectItem = {
  key: string;
  size: "large" | "medium";
  cat: string;
  title: string;
  desc: string;
  challenge: string;
  role: string[];
  outcome: string;
};

export function Projects() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  const items = t.projects.items as ProjectItem[];
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "Tab" && asideRef.current) {
        const focusable = asideRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const ovr = t.projects.overlay;
  const current = open !== null ? items[open] : null;

  return (
    <section id="projects" className="section-dark section-pad">
      <div className="panel-light mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-soft-light text-body-sm uppercase tracking-[0.2em] mb-4">{t.projects.eyebrow}</p>
          <h2 className="font-serif text-h2 mb-4">{t.projects.title}</h2>
          <p className="text-soft-light text-body-lg">{t.projects.desc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8 auto-rows-fr">
          {items.map((p, i) => {
            const spans = ["md:col-span-3", "md:col-span-2", "md:col-span-2", "md:col-span-3"];
            return (
            <motion.button
              key={p.key}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`group text-left card-project overflow-hidden flex flex-col h-full transition hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(118,121,238,0.16)] ${spans[i] ?? "md:col-span-2"}`}
              style={{ borderTopLeftRadius: 12, borderTopRightRadius: 12, borderBottomLeftRadius: 24, borderBottomRightRadius: 24, border: "1px solid rgba(255,255,255,0.12)" }}
            >
              {/* Top cover image */}
              <div className="w-full overflow-hidden aspect-[16/10]">
                <img
                  src={covers[p.key]}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              {/* White bottom */}
              <div className="bg-white p-7 md:p-8 flex flex-col gap-4 flex-1">
                <div className="flex flex-wrap gap-2">
                  {p.cat.split("·").map((tag, k) => (
                    <span
                      key={k}
                      className="text-xs uppercase tracking-[0.14em] px-3 py-1 rounded-full"
                      style={{ background: "rgba(118,121,238,0.10)", color: "#4B4CB8" }}
                    >
                      {tag.trim()}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl md:text-[28px] font-semibold leading-tight">{p.title}</h3>
                <p className="text-soft-light text-body-lg">{p.desc}</p>
                <span className="inline-flex items-center gap-1 mt-auto text-sm font-medium text-gradient-brand">
                  {t.projects.more} <ArrowUpRight size={16} />
                </span>
              </div>
            </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && current && (
          <motion.div
            className="fixed inset-0 z-[60] flex justify-end"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(null)}
            role="dialog" aria-modal="true"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <motion.aside
              ref={asideRef}
              initial={{ x: 24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 24, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full md:max-w-[860px] overflow-y-auto"
              style={{ background: "#F7F7FD", color: "var(--text-on-light)" }}
            >
              <div className="p-8 md:p-12">
                <div className="flex justify-end mb-4">
                  <button
                    ref={closeBtnRef}
                    onClick={() => setOpen(null)}
                    aria-label={ovr.close}
                    className="rounded-full p-2 hover:bg-black/5 transition"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Banner visual */}
                <div
                  className="overlay-banner mb-8 overflow-hidden"
                  style={{ width: "100%", height: 320, borderRadius: 24, border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <img src={covers[current.key]} alt={current.title} className="w-full h-full object-cover" />
                </div>

                <p className="text-xs uppercase tracking-[0.2em] text-soft-light mb-3" style={{ letterSpacing: "0.2em", fontSize: 12 }}>{current.cat}</p>
                <h3 className="font-serif text-4xl md:text-5xl mb-5 leading-tight">{current.title}</h3>
                <p className="text-base md:text-[17px] leading-relaxed mb-8 text-soft-light" style={{ maxWidth: "62ch" }}>{current.desc}</p>

                {/* Grid: Challenge · My role */}
                <motion.div
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
                >
                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.35 }}
                    className="overlay-card"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Target size={16} strokeWidth={1.5} style={{ color: "#4B4CB8" }} />
                      <p className="font-semibold" style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(0,0,0,0.7)" }}>{ovr.challenge}</p>
                    </div>
                    <p className="text-[15px] md:text-base leading-relaxed text-soft-light">{current.challenge}</p>
                  </motion.div>
                  <motion.div
                    variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.35 }}
                    className="overlay-card"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <User size={16} strokeWidth={1.5} style={{ color: "#4B4CB8" }} />
                      <p className="font-semibold" style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(0,0,0,0.7)" }}>{ovr.role}</p>
                    </div>
                    <ul className="list-disc pl-5 space-y-1.5 text-[15px] leading-relaxed text-soft-light">
                      {current.role.map((r, i) => <li key={i}>{r}</li>)}
                    </ul>
                  </motion.div>
                </motion.div>

                {/* Outcome highlight */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.25 }}
                  className="overlay-outcome"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles size={16} strokeWidth={1.5} style={{ color: "#4B4CB8" }} />
                    <p className="font-semibold" style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(0,0,0,0.7)" }}>{ovr.outcome}</p>
                  </div>
                  <p className="text-[15px] md:text-[17px] leading-relaxed">{current.outcome}</p>
                </motion.div>

                {/* Confidentiality note */}
                <div className="mt-10 pt-6 border-t border-black/10">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-soft-light mb-2">{ovr.confidentialityLabel}</p>
                  <p className="text-xs md:text-sm leading-relaxed text-soft-light">{ovr.confidentiality}</p>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
