/**
 * Configuração central do site: nome, contactos, redes e navegação.
 * Alterar aqui reflecte-se em todo o site (header, rodapé, WhatsApp, SEO).
 */

// TODO: confirmar a grafia oficial do nome com o cliente.
// O logo diz "Bacbook Solution, Lda"; alguns textos antigos diziam "Backbook".
const BRAND_NAME = "Bacbook Solution";

// TODO: confirmar com o cliente. Contactos retirados dos cartazes antigos das peças.
// O número do WhatsApp vem de NEXT_PUBLIC_WHATSAPP_NUMBER (formato 258XXXXXXXXX);
// o valor abaixo só é usado se a variável não estiver definida.
const FALLBACK_WHATSAPP_NUMBER = "258868617822";

export const siteConfig = {
  shortName: "2BS",
  brandName: BRAND_NAME,
  legalName: `2BS – ${BRAND_NAME}, Lda`,
  title: `2BS – ${BRAND_NAME} | Máquinas, peças e serviços para empresas`,
  description:
    "Venda de máquinas pesadas e peças sobressalentes, limpeza de escritórios e edifícios, HST e serviços empresariais em Moçambique. Um só parceiro, do terreno ao escritório.",
  url: "https://backbooksolutions.netlify.app",
  locale: "pt_MZ",

  logo: {
    // TODO: substituir por SVG vectorial do logo quando o cliente o enviar.
    default: "/assets/icons/logo.png",
    /** Variante branca para fundos navy (gerada a partir do logo.png). */
    inverted: "/assets/icons/logo-branco.png",
    width: 1283,
    height: 346,
  },

  ogImage: "/assets/images/maquinas/hero-carregadora-cana-garra.jpg",

  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_WHATSAPP_NUMBER,

  contacts: {
    // TODO: confirmar contactos com o cliente (retirados dos cartazes).
    phones: [
      { display: "+258 86 861 7822", href: "tel:+258868617822" },
      { display: "+258 84 813 8485", href: "tel:+258848138485" },
    ],
    email: "geral@2bslda.com",
    address: "Av. Samora Machel, Rua 12326, N.º 529, Cidade da Matola",
  },

  // TODO: preencher com os links reais das redes sociais (deixar vazio esconde o ícone).
  social: {
    facebook: "",
    instagram: "",
  },

  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Máquinas & Peças", href: "#catalogo" },
    { label: "Serviços", href: "#servicos" },
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Contacto", href: "#contacto" },
  ],

  credit: "Desenvolvido pela Collab - FKE",
} as const;

export type SiteConfig = typeof siteConfig;
