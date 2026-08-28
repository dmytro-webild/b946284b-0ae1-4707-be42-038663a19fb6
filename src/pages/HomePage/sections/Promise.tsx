import React from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import Button from '@/components/ui/Button';
import TextAnimation from '@/components/ui/TextAnimation';

export default function PromiseSection() {
  const plans = [
    {
      title: "Fastpris Pakke",
      price: "10 000 kr",
      subtitle: "Engangsbeløp - komplett oppsett",
      description: "Perfekt for lokale bedrifter som vil dominere lokalt søk og få en komplett ny nettside.",
      features: [
        "Google SEO for Topp 3-plassering",
        "Moderne og rask nettsidedesign",
        "Innholdsstrategi & organisk innhold",
        "Oppsett av Meta-annonser",
        "Ingen bindingstid"
      ],
      ctaText: "Velg Fastpris",
      href: "#contact",
      highlighted: false
    },
    {
      title: "CMO Som Tjeneste",
      price: "5 000 kr",
      subtitle: "per måned",
      description: "Din dedikerte markedssjef som kontinuerlig optimaliserer og driver vekst.",
      features: [
        "Kontinuerlig Google SEO-optimalisering",
        "Løpende administrasjon av Meta-annonser",
        "Månedlig organisk innhold og innlegg",
        "Nettsidevedlikehold og konverteringstesting",
        "Månedlig resultatrapport"
      ],
      ctaText: "Start Månedlig",
      href: "#contact",
      highlighted: true
    }
  ];

  return (
    <section id="promise" className="relative">
      <div className="w-content-width mx-auto flex flex-col items-center">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="px-3 py-1 text-sm card rounded-full flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-accent" />
            <span>Garanti & Pris</span>
          </div>
          <TextAnimation
            text="Invester i ekte lokal synlighet"
            variant="slide-up"
            gradientText={true}
            tag="h2"
            className="text-4xl md:text-5xl font-bold tracking-tight text-center"
          />
          <p className="text-accent text-lg max-w-content-width text-center">
            Vi hjelper lokale bedrifter med å klatre til topp 3 på Google. Forutsigbare priser uten skjulte kostnader.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-content-width">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`card p-8 rounded-theme flex flex-col justify-between relative ${ plan.highlighted ?'border-primary-cta shadow-lg' : ''
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 right-6 bg-primary-cta text-primary-cta-text text-xs font-semibold px-3 py-1 rounded-full">
                  Mest Populær
                </div>
              )}
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.title}</h3>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
                  <span className="text-sm text-accent">{plan.subtitle}</span>
                </div>
                <p className="text-sm text-accent mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-3 text-sm text-foreground">
                      <Check className="w-4 h-4 text-primary-cta shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button
                text={plan.ctaText}
                href={plan.href}
                variant={plan.highlighted ? "primary" : "secondary"}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}