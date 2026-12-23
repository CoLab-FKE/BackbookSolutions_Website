import type { Product } from "@/@types/Product";
import { siteConfig } from "@/config/site";

const GREETING = "Olá 2BS,";

/** Gera `https://wa.me/<numero>?text=<mensagem codificada>`. Função pura. */
export function buildWhatsAppUrl(message: string, number: string = siteConfig.whatsappNumber): string {
  const digits = number.replace(/\D/g, "");
  const text = encodeURIComponent(message.trim());
  return text ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/${digits}`;
}

/** Ex.: "Olá 2BS, tenho interesse em: Escavadora CAT 320 (Ref. MAQ-003). ..." */
export function productMessage(product: Pick<Product, "name" | "ref">): string {
  return `${GREETING} tenho interesse em: ${product.name} (Ref. ${product.ref}). Gostaria de saber preço e disponibilidade.`;
}

/** Ex.: "Olá 2BS, gostaria de pedir um orçamento para limpeza de escritórios." */
export function serviceMessage(subject: string): string {
  return `${GREETING} gostaria de pedir um orçamento para ${subject}.`;
}

/** Ex.: "Olá 2BS, procuro: pá carregadora (Interesse: Máquina)." */
export function quickRequestMessage(query: string, interest?: string): string {
  const what = query.trim() || "mais informações";
  const context = interest ? ` (Interesse: ${interest})` : "";
  return `${GREETING} procuro: ${what}${context}.`;
}

/** Mensagem genérica para o botão flutuante e o header. */
export function genericMessage(): string {
  return `${GREETING} gostaria de mais informações sobre os vossos produtos e serviços.`;
}
