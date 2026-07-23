import { createFileRoute } from "@tanstack/react-router";
import { I18nProvider } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { HowIWork } from "@/components/HowIWork";
import { Quote } from "@/components/Quote";
import { Footer } from "@/components/Footer";
import { ParallaxBackdrop } from "@/components/ParallaxBackdrop";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Valentina Hernández — Product Designer · UX/UI" },
      { name: "description", content: "Diseño productos que las personas comprenden, adoptan y quieren usar. Portafolio de Valentina Hernández, diseñadora de producto UX/UI." },
      { property: "og:title", content: "Valentina Hernández — Product Designer" },
      { property: "og:description", content: "Portafolio de diseño de producto UX/UI." },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Index() {
  return (
    <I18nProvider>
      <div className="min-h-screen relative">
        <ParallaxBackdrop />
        <Navbar />
        <main className="relative z-10">

          <Hero />
          <Projects />
          <Quote />
          <About />
          <HowIWork />
        </main>
        <Footer />
      </div>
    </I18nProvider>
  );
}
