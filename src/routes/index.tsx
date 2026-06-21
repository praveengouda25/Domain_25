import { createFileRoute } from "@tanstack/react-router";
import { AnimatedBackground } from "@/components/layout/AnimatedBackground";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { VisionMission } from "@/components/sections/VisionMission";
import { Impact } from "@/components/sections/Impact";
import { WhyUs } from "@/components/sections/WhyUs";
import { PrivacyPolicy } from "@/components/sections/PrivacyPolicy";
import { Technology, Leadership } from "@/components/sections/Technology";
import { JoinUs } from "@/components/sections/JoinUs";
import { Contact } from "@/components/sections/Contact";
import { AIAssistant } from "@/components/sections/AIAssistant";
import { PUBLIC_EMAIL, PHONE } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VISTARX SOLUTIONS PVT. LTD. — Voice of People" },
      {
        name: "description",
        content:
          "VISTARX Solutions — premium consulting, political strategy, marketing & community engagement. Luxury corporate experience built on trust and results.",
      },
      { property: "og:title", content: "VISTARX SOLUTIONS PVT. LTD. — Voice of People" },
      {
        property: "og:description",
        content: "Premium consulting, political strategy, marketing & community engagement.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://spark-forms-sheets.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://spark-forms-sheets.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "VISTARX Solutions Pvt. Ltd.",
          url: "https://spark-forms-sheets.lovable.app",
          telephone: PHONE,
          email: PUBLIC_EMAIL,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      <AnimatedBackground />
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <VisionMission />
        <Impact />
        <Technology />
        <Leadership />
        <WhyUs />
        <PrivacyPolicy />
        <JoinUs />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}
