"use client";

import { Menu, MessageCircle, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import Container from "@/components/ui/Container";
import Logo from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { headerContent, whatsappLabels } from "@/data/content";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, genericMessage } from "@/lib/whatsapp";

const SCROLL_THRESHOLD = 24;
const easeOut = [0.16, 1, 0.3, 1] as const;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const shouldReduceMotion = useReducedMotion();
  const whatsappUrl = buildWhatsAppUrl(genericMessage());

  // Transparente sobre o hero; sólido com blur depois de começar o scroll.
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > SCROLL_THRESHOLD));

  function closeMenu() {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }

  // Menu aberto: bloqueia o scroll da página e fecha com Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  // No mobile, desbloqueia o scroll antes de navegar para a âncora.
  function handleMobileNav(href: string) {
    return (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      document.body.style.overflow = "";
      setMenuOpen(false);
      document.querySelector(href)?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
      window.history.pushState(null, "", href);
    };
  }

  const solid = scrolled || menuOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-20 focus:bg-brand-yellow focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-navy"
      >
        {headerContent.skipToContent}
      </a>

      <div
        className={cn(
          "relative z-10 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
          solid
            ? "border-white/10 bg-brand-navy-950/90 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-6 lg:h-20">
          <a href="#inicio" aria-label={headerContent.homeLabel} className="shrink-0">
            <Logo variant="inverted" eager className="w-32 lg:w-40" />
          </a>

          <nav aria-label={headerContent.mainNavLabel} className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative py-2 text-sm font-semibold text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-brand-yellow transition-transform duration-300 group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink
              href={whatsappUrl}
              external
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex lg:h-10 lg:px-5"
            >
              <MessageCircle aria-hidden className="size-4" />
              {whatsappLabels.header}
            </ButtonLink>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? headerContent.closeMenu : headerContent.openMenu}
              className="grid size-11 cursor-pointer place-items-center rounded-sm text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              {menuOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
            </button>
          </div>
        </Container>
      </div>

      {/* Menu mobile em ecrã inteiro */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id={menuId}
            key="mobile-menu"
            initial={shouldReduceMotion ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={shouldReduceMotion ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: shouldReduceMotion ? 0.15 : 0.5, ease: easeOut }}
            className="fixed inset-0 flex flex-col overflow-y-auto bg-brand-navy-950 pt-24 pb-10 text-white lg:hidden"
          >
            <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 text-white/[0.04]" />

            <Container className="relative flex flex-1 flex-col justify-between gap-12">
              <nav aria-label={headerContent.mobileNavLabel}>
                <ul className="border-t border-white/10">
                  {siteConfig.nav.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, ease: easeOut, delay: 0.15 + index * 0.06 }}
                      className="border-b border-white/10"
                    >
                      <a
                        href={item.href}
                        onClick={handleMobileNav(item.href)}
                        className="flex items-baseline gap-4 py-4 font-display text-4xl font-bold uppercase tracking-tight transition-colors hover:text-brand-yellow sm:text-5xl"
                      >
                        <span className="font-sans text-xs font-bold tracking-[0.2em] text-brand-yellow">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.45 }}
                className="flex flex-col gap-6"
              >
                <div className="text-sm text-white/70">
                  <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                    {headerContent.mobileContactsTitle}
                  </p>
                  {siteConfig.contacts.phones.map((phone) => (
                    <a key={phone.href} href={phone.href} className="block py-1 hover:text-white">
                      {phone.display}
                    </a>
                  ))}
                  <a href={`mailto:${siteConfig.contacts.email}`} className="block py-1 hover:text-white">
                    {siteConfig.contacts.email}
                  </a>
                </div>

                <ButtonLink href={whatsappUrl} external variant="primary" size="lg" className="w-full">
                  <MessageCircle aria-hidden className="size-5" />
                  {whatsappLabels.header}
                </ButtonLink>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
