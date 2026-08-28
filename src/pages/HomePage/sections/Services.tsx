import FeaturesBento from "@/components/sections/features/FeaturesBento";

export default function ServicesSection() {
  return (
    <div id="services" data-webild-section="Services">
      <FeaturesBento
        tag="Tjenester"
        title="Komplett markedsføring som din eksterne CMO"
        description="Vi hjelper lokale bedrifter med å rangere topp 3 på Google og bygge en helhetlig digital tilstedeværelse som skaper vekst."
        textAnimation="slide-up"
        features={[
          {
            title: "Google SEO (Topp 3)",
            description: "Bli synlig på topp 3 i Google for relevante lokal-søk. Vi garanterer resultater eller pengene tilbake.",
            bentoComponent: "checklist-timeline",
            heading: "SEO-prosessen",
            subheading: "Målrettet lokal optimalisering",
            completedLabel: "Topp 3 oppnådd",
            checklistItems: [
              { label: "Søkeordanalyse", detail: "Identifiserer lokale søk med høy kjøpsintensjon" },
              { label: "On-Page & Google Business", detail: "Teknisk og innholdsmessig optimalisering" },
              { label: "Lokal Autoritet", detail: "Bygger lokal dominans og klatrer til topp 3" },
            ],
          },
          {
            title: "Nettsidedesign",
            description: "Raske, moderne og konverterende nettsider skreddersydd for din lokale bedrift.",
            bentoComponent: "orbiting-icons",
            centerIcon: "Globe",
            orbitIcons: ["Layout", "Smartphone", "Zap", "Shield"],
          },
          {
            title: "Meta-annonser",
            description: "Effektive kampanjer på Facebook og Instagram som skaper jevn strøm av nye kunder.",
            bentoComponent: "animated-bar-chart",
          },
          {
            title: "Organisk innhold & CMO-støtte",
            description: "Strategisk rådgivning og innholdsproduksjon som styrker merkevaren din over tid.",
            bentoComponent: "icon-text-marquee",
            centerIcon: "Sparkles",
            marqueeTexts: ["Strategi", "Innhold", "Vekst", "SEO", "Sosiale Medier"],
          },
        ]}
      />
    </div>
  );
}