import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { PortfolioService } from "@/services/portfolioService";
import { ExperienceAccordion } from "./features/about/ExperienceAccordion";
import profile from "@/assets/profile-new.png";

export function About() {
  const { lang } = useI18n();
  const aboutData = PortfolioService.getAbout(lang);

  const tabs = [
    { id: "exp", label: aboutData.tabs.exp },
    { id: "edu", label: aboutData.tabs.edu },
    { id: "skills", label: aboutData.tabs.skills },
    { id: "tools", label: aboutData.tabs.tools },
  ] as const;

  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("exp");

  const renderTabContent = () => {
    if (activeTab === "exp") {
      return (
        <ExperienceAccordion
          items={aboutData.tabs.expItems}
          labels={aboutData.tabs.labels}
        />
      );
    }

    if (activeTab === "edu") {
      return (
        <ul className="space-y-4">
          {aboutData.tabs.eduItems.map((it, i) => (
            <li key={i} className="card-light p-5">
              <div className="flex flex-wrap justify-between gap-2 mb-1">
                <h4 className="text-lg font-semibold">{it.role}</h4>
                <span className="text-soft-light text-sm">{it.company}</span>
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-soft-light">
                {it.period}
              </p>
            </li>
          ))}
        </ul>
      );
    }

    const list =
      activeTab === "skills"
        ? aboutData.tabs.skillItems
        : aboutData.tabs.toolItems;

    return (
      <div className="flex flex-wrap gap-2">
        {list.map((item) => (
          <span
            key={item}
            className="px-4 py-2 rounded-full text-sm"
            style={{
              background: "rgba(118,121,238,0.08)",
              border: "1px solid rgba(118,121,238,0.16)",
            }}
          >
            {item}
          </span>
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
              className="relative rounded-3xl overflow-hidden w-full max-w-[272px] mx-auto aspect-[4/5]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(118,121,238,0.18), rgba(247,247,253,0.5))",
              }}
            >
              <img
                src={profile}
                alt="Valentina Hernández"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="md:col-span-7">
            <p className="text-soft-light text-body-sm uppercase tracking-[0.2em] mb-4">
              {aboutData.eyebrow}
            </p>
            <h2 className="font-serif text-h2 mb-6">{aboutData.title}</h2>
            <p className="text-body-lg text-soft-light mb-4">{aboutData.p1}</p>
            <p className="text-body-lg text-soft-light mb-4">{aboutData.p2}</p>
            <p className="text-body-lg text-soft-light mb-8">{aboutData.p3}</p>

            <div
              className="flex flex-wrap gap-1 rounded-full p-1 w-fit mb-8"
              style={{ background: "rgba(0,0,0,0.05)" }}
              role="tablist"
            >
              {tabs.map((tb) => (
                <button
                  key={tb.id}
                  role="tab"
                  aria-selected={activeTab === tb.id}
                  onClick={() => setActiveTab(tb.id)}
                  className="px-4 py-2 rounded-full text-sm font-medium transition"
                  style={
                    activeTab === tb.id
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
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.3 }}
              >
                {renderTabContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
