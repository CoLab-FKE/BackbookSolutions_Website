import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import { footerContent, headerContent } from "@/data/content";
import { services } from "@/data/services";
import { getCurrentYear } from "@/utils/getCurrentYear";

const socialNetworks: Record<keyof typeof siteConfig.social, { label: string; icon: LucideIcon }> = {
  facebook: { label: "Facebook", icon: Facebook },
  instagram: { label: "Instagram", icon: Instagram },
};

const headingClass = "text-xs font-bold tracking-[0.2em] text-brand-yellow uppercase";
const linkClass = "text-white/70 transition-colors hover:text-white";

export default function Footer() {
  const { contacts, social } = siteConfig;
  // Só mostra redes com link preenchido em config/site.ts.
  const socialLinks = (Object.keys(social) as (keyof typeof social)[]).filter((key) => social[key]);

  return (
    <footer className="bg-brand-navy-950 text-white">
      <div aria-hidden className="h-1 bg-brand-yellow" />

      <Container className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-5 lg:col-span-4">
          <a href="#inicio" aria-label={headerContent.homeLabel} className="w-fit">
            <Logo variant="inverted" className="w-40" />
          </a>
          <p className="max-w-sm text-white/70">{footerContent.description}</p>
          <a
            href="#catalogo"
            className="group inline-flex w-fit items-center gap-2 border-b border-brand-yellow pb-1 font-semibold text-white"
          >
            {footerContent.catalogLabel}
            <ArrowUpRight
              aria-hidden
              className="size-4 text-brand-yellow transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          {socialLinks.length > 0 && (
            <ul className="flex gap-2">
              {socialLinks.map((key) => {
                const { label, icon: Icon } = socialNetworks[key];
                return (
                  <li key={key}>
                    <a
                      href={social[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid size-10 place-items-center border border-white/15 text-white/80 transition-colors hover:border-brand-yellow hover:text-brand-yellow"
                    >
                      <Icon aria-hidden className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <nav aria-label={footerContent.quickLinksTitle} className="lg:col-span-2">
          <h2 className={headingClass}>{footerContent.quickLinksTitle}</h2>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className={headingClass}>{footerContent.servicesTitle}</h2>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <a href="#servicos" className={linkClass}>
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* TODO: confirmar contactos com o cliente (ver config/site.ts). */}
        <address className="not-italic lg:col-span-3">
          <h2 className={headingClass}>{footerContent.contactsTitle}</h2>
          <ul className="mt-5 flex flex-col gap-4 text-sm">
            {contacts.phones.map((phone) => (
              <li key={phone.href}>
                <a href={phone.href} className={`flex items-center gap-3 ${linkClass}`}>
                  <Phone aria-hidden className="size-4 shrink-0 text-brand-yellow" />
                  {phone.display}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${contacts.email}`} className={`flex items-center gap-3 ${linkClass}`}>
                <Mail aria-hidden className="size-4 shrink-0 text-brand-yellow" />
                {contacts.email}
              </a>
            </li>
            <li className="flex gap-3 text-white/70">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-brand-yellow" />
              {contacts.address}
            </li>
          </ul>
        </address>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {getCurrentYear()} {siteConfig.legalName}. {footerContent.rights}
          </p>
          <p>{siteConfig.credit}</p>
        </Container>
      </div>
    </footer>
  );
}
