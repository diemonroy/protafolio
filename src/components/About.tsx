import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import profile from "@/assets/profile.png";
import { ChevronDown } from "lucide-react";

type ExpItem = {
  role: string;
  company: string;
  period: string;
  responsibilities?: string[];
  achievements?: string[];
  tools?: string[];
  extra?: string;
  desc?: string;
};

function ExperienceAccordion({ items, labels }: { items: ExpItem[]; labels: any }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  return (
    <ul className="flex flex-col gap-3">
      {items.map((it, i) => {
        const isOpen = openIdx === i;
        return (
          <li
            key={i}
            className="card-light overflow-hidden"
            style={{ borderRadius: 20 }}
          >
            <button
              onClick={() => setOpenIdx(isOpen ? null : i)}
              className="w-full text-left p-5 md:p-6 flex items-start justify-between gap-4 transition hover:bg-black/[0.02]"
              aria-expanded={isOpen}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h4 className="text-lg md:text-xl font-semibold">{it.role}</h4>
                  <span className="text-soft-light text-sm">{it.company}</span>
                </div>
                {it.period && (
                  <p className="text-xs uppercase tracking-[0.14em] text-soft-light mt-1">{it.period}</p>
                )}
              </div>
              <ChevronDown
                size={22}
                className="shrink-0 mt-1 transition-transform"
                style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 md:px-6 pb-6 flex flex-col gap-5">
                    {it.responsibilities && it.responsibilities.length > 0 && (
                      <Section title={labels.responsibilities} items={it.responsibilities} />
                    )}
                    {it.achievements && it.achievements.length > 0 && (
                      <Section title={labels.achievements} items={it.achievements} />
                    )}
                    {it.tools && it.tools.length > 0 && (
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-soft-light mb-2">{labels.tools}</p>
                        <div className="flex flex-wrap gap-2">
                          {it.tools.map((tool) => (
                            <span
                              key={tool}
                              className="px-3 py-1 rounded-full text-xs"
                              style={{ background: "rgba(118,121,238,0.10)", border: "1px solid rgba(118,121,238,0.16)", color: "#4B4CB8" }}
                            >{tool}</span>
                          ))}
                        </div>
                      </div>
                    )}
                    {it.extra && (
                      <div>
                        <p className="text-xs uppercase tracking-[0.14em] text-soft-light mb-2">{labels.extra}</p>
                        <p className="text-soft-light text-body-sm leading-relaxed">{it.extra}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

function Section({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.14em] text-soft-light mb-2">{title}</p>
      <ul className="list-disc pl-5 space-y-1.5 text-soft-light text-[15px] leading-relaxed">
        {items.map((s, i) => <li key={i}>{s}</li>)}
      </ul>
    </div>
  );
}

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
    if (tab === "exp") {
      return <ExperienceAccordion items={t.about.tabs.expItems} labels={t.about.tabs.labels} />;
    }
    if (tab === "edu") {
      return (
        <ul className="space-y-4">
          {t.about.tabs.eduItems.map((it: any, i: number) => (
            <li key={i} className="card-light p-5">
              <div className="flex flex-wrap justify-between gap-2 mb-1">
                <h4 className="text-lg font-semibold">{it.role}</h4>
                <span className="text-soft-light text-sm">{it.company}</span>
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-soft-light">{it.period}</p>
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
    <section id="about" className="section-dark section-pad">
      <div className="panel-light mx-auto">
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-5">
            <div
              className="relative rounded-3xl overflow-hidden aspect-[4/5]"
              style={{ background: "linear-gradient(180deg, rgba(118,121,238,0.18), rgba(247,247,253,0.5))" }}
            >
              <img src={profile} alt="Valentina Hernández" className="w-full h-full object-cover object-center" />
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
      </div>
    </section>
  );
}
