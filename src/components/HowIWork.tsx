import { useI18n } from "@/lib/i18n";
import { PortfolioService } from "@/services/portfolioService";
import { motion } from "framer-motion";

const cardClasses = ["work-card-1", "work-card-2", "work-card-3"];
const glowColors = [
  "rgba(180,170,255,0.55)",
  "rgba(170,210,255,0.48)",
  "rgba(200,240,255,0.42)",
];

function OrganicGlow({ color }: { color: string }) {
  return (
    <svg
      className="work-card-glow"
      viewBox="0 0 200 120"
      preserveAspectRatio="none"
      aria-hidden
    >
      <path
        d="M-10,60 C30,20 60,90 100,55 C140,20 170,80 220,40"
        stroke={color}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M-20,80 C40,50 80,100 130,70 C170,50 200,90 230,70"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function HowIWork() {
  const { lang } = useI18n();
  const howData = PortfolioService.getHow(lang);

  return (
    <section id="how" className="section-dark section-pad relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(118,121,238,0.08), transparent 55%)",
        }}
        aria-hidden
      />
      <div className="container mx-auto relative">
        <div className="max-w-2xl mb-14">
          <p className="text-soft-dark text-body-sm uppercase tracking-[0.2em] mb-4">
            {howData.eyebrow}
          </p>
          <h2 className="font-serif text-h2">{howData.title}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {howData.items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`work-card ${cardClasses[i] ?? "work-card-1"}`}
            >
              <OrganicGlow color={glowColors[i] ?? glowColors[0]} />
              <div>
                <div className="work-card-num">{String(i + 1).padStart(2, "0")}</div>
              </div>
              <div>
                <h3 className="work-card-title">{it.title}</h3>
                <p className="work-card-body">{it.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
