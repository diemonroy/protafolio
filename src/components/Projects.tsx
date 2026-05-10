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

  // Layout: card 0 large, 1 medium, 2 medium, 3 large
  const sizes = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-secondary-dark text-body-sm uppercase tracking-[0.2em] mb-4">{t.projects.eyebrow}</p>
          <h2 className="text-h2 mb-4">{t.projects.title}</h2>
          <p className="text-secondary-dark text-body-lg">{t.projects.desc}</p>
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
              className={`group text-left rounded-3xl overflow-hidden p-7 md:p-9 min-h-[260px] md:min-h-[320px] flex flex-col justify-between glass hover:bg-white/[0.07] transition ${sizes[i]}`}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none"
                style={{ background: "radial-gradient(800px circle at var(--x,50%) var(--y,50%), rgba(118,121,238,0.12), transparent 40%)" }}
                aria-hidden
              />
              <span className="text-body-sm text-secondary-dark uppercase tracking-[0.18em]">{p.cat}</span>
              <div>
                <h3 className="font-serif italic text-3xl md:text-4xl mb-3">{p.title}</h3>
                <p className="text-secondary-dark text-body-lg max-w-md">{p.desc}</p>
                <span className="inline-flex items-center gap-1 mt-6 text-sm text-white/90 group-hover:text-gradient-brand">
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
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
            <motion.aside
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full md:max-w-[720px] overflow-y-auto"
              style={{ background: "#F7F7FD", color: "var(--text-primary)" }}
            >
              <div className="p-10 md:p-12">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em]" style={{ color: "var(--text-secondary)" }}>{items[open].cat}</p>
                    <h3 className="font-serif italic text-4xl md:text-5xl mt-2" style={{ color: "var(--text-primary)" }}>{items[open].title}</h3>
                  </div>
                  <button
                    ref={closeBtnRef}
                    onClick={() => setOpen(null)}
                    aria-label={t.projects.overlay.close}
                    className="rounded-full p-2 hover:bg-black/5 transition"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div
                  className="rounded-2xl mb-10 aspect-[16/10]"
                  style={{ background: "linear-gradient(135deg, #E9E9F5 0%, #D7D7EF 100%)" }}
                  aria-hidden
                />

                {Object.entries(t.projects.overlay.body).map(([key, value]: any) => (
                  <section key={key} className="mb-8">
                    <h4 className="font-serif italic text-2xl mb-2">{(t.projects.overlay as any)[key]}</h4>
                    <p className="text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{value}</p>
                  </section>
                ))}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
