import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { ArrowUpRight, X } from "lucide-react";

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

  const sizes = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

  const ovr = t.projects.overlay;
  const blocks = open !== null ? [
    { label: ovr.challenge, content: ovr.body.challenge },
    { label: ovr.role, content: ovr.body.role },
    { label: ovr.result, content: ovr.body.result },
    { label: ovr.process, content: ovr.body.process },
  ] : [];

  return (
    <section id="projects" className="section-light py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-soft-light text-body-sm uppercase tracking-[0.2em] mb-4">{t.projects.eyebrow}</p>
          <h2 className="font-serif text-h2 mb-4">{t.projects.title}</h2>
          <p className="text-soft-light text-body-lg">{t.projects.desc}</p>
        </div>

        <div className="grid md:grid-cols-12 gap-5">
          {items.map((p, i) => (
            <motion.button
              key={i}
              onClick={() => setOpen(i)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`group text-left card-light p-7 md:p-9 min-h-[260px] md:min-h-[320px] flex flex-col justify-between transition hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(118,121,238,0.12)] ${sizes[i]}`}
            >
              <span className="text-body-sm text-soft-light uppercase tracking-[0.18em]">{p.cat}</span>
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold mb-3 leading-tight">{p.title}</h3>
                <p className="text-soft-light text-body-lg max-w-md">{p.desc}</p>
                <span className="inline-flex items-center gap-1 mt-6 text-sm font-medium text-gradient-brand">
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
              className="relative h-full w-full md:max-w-[760px] overflow-y-auto"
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
                  style={{
                    height: 280,
                    background: "linear-gradient(135deg, #E9E9F5 0%, #C9C9EC 60%, #B6B4F0 100%)",
                  }}
                  aria-hidden
                />

                <p className="text-xs uppercase tracking-[0.2em] text-soft-light mb-3">{items[open].cat}</p>
                <h3 className="font-serif text-4xl md:text-5xl mb-5 leading-tight">{items[open].title}</h3>

                <div className="mb-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-soft-light mb-2">{ovr.summaryLabel}</p>
                  <p className="text-base md:text-[17px] leading-relaxed">{ovr.body.summary}</p>
                </div>

                {/* Editorial 2x2 grid */}
                <motion.div
                  className="grid sm:grid-cols-2 gap-4 mt-10"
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
