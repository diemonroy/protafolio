import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { ArrowUpRight, X } from "lucide-react";

const covers = [
  "linear-gradient(135deg, #7679EE 0%, #4B3E9E 60%, #1E1740 100%)",
  "linear-gradient(135deg, #A3C4E8 0%, #5F73A8 55%, #1B2340 100%)",
  "linear-gradient(135deg, #EFD9C4 0%, #C68F6A 55%, #4A2A1F 100%)",
  "linear-gradient(135deg, #C7EFE3 0%, #6DAF9E 55%, #1F3B36 100%)",
];

export function Projects() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  const items = t.projects.items as Array<{ cat: string; title: string; desc: string }>;
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const ovr = t.projects.overlay;
  const blocks = open !== null ? [
    { label: ovr.role, content: ovr.body.role },
    { label: ovr.challenge, content: ovr.body.challenge },
    { label: ovr.process, content: ovr.body.process },
    { label: ovr.result, content: ovr.body.result },
  ] : [];

  return (
    <section id="projects" className="section-dark section-pad">
      <div className="panel-light mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-soft-light text-body-sm uppercase tracking-[0.2em] mb-4">{t.projects.eyebrow}</p>
          <h2 className="font-serif text-h2 mb-4">{t.projects.title}</h2>
          <p className="text-soft-light text-body-lg">{t.projects.desc}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {items.map((p, i) => (
            <motion.button
              key={i}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group text-left card-project overflow-hidden flex flex-col transition hover:-translate-y-0.5 hover:shadow-[0_18px_50px_rgba(118,121,238,0.16)]"
            >
              {/* Top cover */}
              <div
                className="w-full aspect-[16/10]"
                style={{ background: covers[i % covers.length] }}
                aria-hidden
              />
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
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex justify-end"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(null)}
            role="dialog" aria-modal="true"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full md:max-w-[820px] overflow-y-auto"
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
                  className="rounded-[20px] mb-8 overflow-hidden"
                  style={{ height: 280, background: covers[open % covers.length] }}
                  aria-hidden
                />

                <p className="text-xs uppercase tracking-[0.2em] text-soft-light mb-3">{items[open].cat}</p>
                <h3 className="font-serif text-4xl md:text-5xl mb-5 leading-tight">{items[open].title}</h3>

                <div className="mb-8">
                  <p className="text-xs uppercase tracking-[0.2em] text-soft-light mb-2">{ovr.summaryLabel}</p>
                  <p className="text-base md:text-[17px] leading-relaxed">{ovr.body.summary}</p>
                </div>

                {/* Vertical stack: Rol → Reto → Proceso → Resultado */}
                <motion.div
                  className="flex flex-col gap-4"
                  initial="hidden"
                  animate="show"
                  variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
                >
                  {blocks.map((b) => (
                    <motion.div
                      key={b.label}
                      variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                      transition={{ duration: 0.3 }}
                      className="card-mauve p-6"
                    >
                      <p
                        className="mb-3 font-semibold"
                        style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(0,0,0,0.7)" }}
                      >
                        {b.label}
                      </p>
                      <p className="text-[15px] md:text-base leading-relaxed text-soft-light">{b.content}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
