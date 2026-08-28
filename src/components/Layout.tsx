import { Outlet } from 'react-router-dom';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import NavbarDropdown from "@/components/ui/NavbarDropdown";
import FooterSimpleReveal from "@/components/sections/footer/FooterSimpleReveal";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="none" heroBackground="none">
      <SiteBackgroundSlot />
      <NavbarDropdown
                logo="CMO Local"
                navItems={[
                  { name: "Tjenester", href: "#services" },
                  { name: "Garanti & Pris", href: "#promise" },
                  { name: "FAQ", href: "#faq" },
                  { name: "Kontakt", href: "#contact" },
                ]}
                ctaButton={{ text: "Rangere Topp 3", href: "#contact" }}
              />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterSimpleReveal
                brand="CMO Local"
                columns={[
                  {
                    title: "Navigasjon",
                    items: [
                      { label: "Tjenester", href: "#services" },
                      { label: "Garanti & Pris", href: "#promise" },
                      { label: "FAQ", href: "#faq" },
                      { label: "Kontakt", href: "#contact" },
                    ],
                  },
                  {
                    title: "Tjenester",
                    items: [
                      { label: "Google SEO (Topp 3)", href: "#services" },
                      { label: "Nettsidedesign", href: "#services" },
                      { label: "Meta-annonser", href: "#services" },
                      { label: "Organisk innhold", href: "#services" },
                    ],
                  },
                ]}
                copyright="© 2026 CMO Local. Alle rettigheter reservert."
                links={[
                  { label: "Personvern", href: "#" },
                  { label: "Vilkår", href: "#" },
                ]}
              />
    </StyleProvider>
  );
}
