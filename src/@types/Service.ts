import type { LucideIcon } from "lucide-react";

/**
 * - `featured`: serviços principais, com card próprio no bento.
 * - `secondary`: serviços empresariais complementares, agrupados num só bloco.
 *   Para remover um serviço, basta apagá-lo do array em `data/services.ts`.
 */
export type ServiceTier = "featured" | "secondary";

/** Onde o serviço actua: a ponte "do terreno ao escritório". */
export type ServiceArea = "terreno" | "escritorio";

export type ServiceCta =
  | { type: "anchor"; label: string; href: string }
  | { type: "whatsapp"; label: string; /** Texto usado em "gostaria de pedir um orçamento para ..." */ subject: string };

export type Service = {
  id: string;
  tier: ServiceTier;
  area: ServiceArea;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Se não existir, é mostrado um placeholder com o ícone. */
  image?: string;
  imageAlt?: string;
  cta?: ServiceCta;
};
