import React from 'react';
import { Search, Rocket, BarChart3, Target } from 'lucide-react';
import TextAnimation from '@/components/ui/TextAnimation';

export default function WorkSection() {
  const steps = [
    {
      icon: Search,
      step: "01",
      title: "Lokal SEO-analyse",
      description: "Vi kartlegger søkeordene dine lokale kunder bruker og analyserer konkurrente dine for å finne beste vei til Topp 3 på Google."
    },
    {
      icon: Target,
      step: "02",
      title: "Nettside & Innhold",
      description: "Vi bygger eller optimaliserer nettsiden din med organisk innhold designet for å konvertere besøkende til betalende kunder."
    },
    {
      icon: Rocket,
      step: "03",
      title: "Meta-annonser & Målgruppe",
      description: "Vi setter opp målrettede Meta-annonser (Facebook & Instagram) som fanger opp lokal etterspørsel umiddelbart."
    },
    {
      icon: BarChart3,
      step: "04",
      title: "Rapportering som din CMO",
      description: "Vi fungerer som din eksterne markedssjef med løpende optimalisering og oppdateringer om vekst."
    }
  ];

  return (
    <section id="work" className="relative">
      <div className="w-content-width mx-auto flex flex-col">
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="px-3 py-1 text-sm card rounded-full">
            <span>Prosessen</span>
          </div>
          <TextAnimation
            text="Slik tar vi din bedrift til Topp 3"
            variant="slide-up"
            gradientText={true}
            tag="h2"
            className="text-4xl md:text-5xl font-bold tracking-tight text-center"
          />
          <p className="text-accent text-lg max-w-content-width text-center">
            En strukturert og resultatorientert metode for å dominere ditt lokale marked.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="card p-6 rounded-theme flex flex-col justify-between gap-6">
                <div className="flex items-center justify-between">
                  <div className="p-3 primary-button rounded-xl">
                    <Icon className="w-6 h-6 text-primary-cta-text" />
                  </div>
                  <span className="text-3xl font-extrabold text-accent/40">{item.step}</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-accent leading-relaxed">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}