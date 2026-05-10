import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import profile from "@/assets/profile.png";

export function About() {
  const { t } = useI18n();
  const tabs = [
    { id: "exp", label: t.about.tabs.exp },
    { id: "edu", label: t.about.tabs.edu },
    { id: "skills", label: t.about.tabs.skills },
    { id: "tools", label: t.about.tabs.tools },
  ] as const;
  const [tab, setTab] = useState<typeof tabs[number]["id"]>("exp");

  const renderTab = () => {
    if (tab === "exp" || tab === "edu") {
      const items = tab === "exp" ? t.about.tabs.expItems : t.about.tabs.eduItems;
      return (
        <ul className="space-y-4">
          {items.map((it: any, i: number) => (
            <li key={i} className="card-light p-5">
              <div className="flex flex-wrap justify-between gap-2 mb-1">
                <h4 className="text-lg font-semibold">{it.role}</h4>
                <span className="text-soft-light text-sm">{it.company}</span>
              </div>
              {it.desc && <p className="text-soft-light text-body-sm">{it.desc}</p>}
            </li>
          ))}
        </ul>
      );
    }
    const list: string[] = tab === "skills" ? t.about.tabs.skillItems : t.about.tabs.toolItems;
    return (
      <div className="flex flex-wrap gap-2">
        {list.map((s) => (
          <span
            key={s}
            className="px-4 py-2 rounded-full text-sm"
            style={{ background: "rgba(118,121,238,0.08)", border: "1px solid rgba(118,121,238,0.16)" }}
          >{s}</span>
        ))}
      </div>
    );
  };

  return (
    <section id="about" className="section-light py-24 md:py-32">
      <div className="container mx-auto px-6 grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          <div
            className="relative rounded-3xl overflow-hidden aspect-[4/5]"
            style={{ background: "linear-gradient(180deg, rgba(118,121,238,0.18), rgba(247,247,253,0.5))" }}
          >
            <img src={profile} alt="Valentina Hernández" className="w-full h-full object-cover object-top" />
          </div>
        </div>
        <div className="md:col-span-7">
          <p className="text-soft-light text-body-sm uppercase tracking-[0.2em] mb-4">{t.about.eyebrow}</p>
          <h2 className="font-serif text-h2 mb-6">{t.about.title}</h2>
          <p className="text-body-lg text-soft-light mb-4">{t.about.p1}</p>
          <p className="text-body-lg text-soft-light mb-8">{t.about.p2}</p>

          <div
            className="flex flex-wrap gap-1 rounded-full p-1 w-fit mb-8"
            style={{ background: "rgba(0,0,0,0.05)" }}
            role="tablist"
          >
            {tabs.map((tb) => (
              <button
                key={tb.id}
                role="tab"
                aria-selected={tab === tb.id}
                onClick={() => setTab(tb.id)}
                className="px-4 py-2 rounded-full text-sm font-medium transition"
                style={
                  tab === tb.id
                    ? { background: "var(--gradient-brand)", color: "#fff" }
                    : { color: "rgba(0,0,0,0.6)" }
                }
              >
                {tb.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
            >
              {renderTab()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
