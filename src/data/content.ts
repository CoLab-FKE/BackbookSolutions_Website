/**
 * Textos das secções da página inicial.
 * Os componentes em `components/sections/` lêem daqui, para que os textos
 * possam ser revistos sem mexer no layout.
 */
import {
  BadgeCheck,
  Building2,
  ClipboardList,
  Layers,
  MapPinned,
  Tractor,
  type LucideIcon,
} from "lucide-react";

export const hero = {
  eyebrow: "Máquinas · Peças sobressalentes · Serviços para empresas",
  /** Cada linha é animada separadamente (reveal de máscara). */
  titleLines: ["Máquinas que movem a sua obra.", "Serviços que mantêm a sua empresa a funcionar."],
  subtitle:
    "Na 2BS, combinamos a venda de máquinas pesadas e peças sobressalentes com serviços de limpeza de escritórios e edifícios e consultoria em HST. Um só parceiro, do terreno ao escritório, com qualidade e acompanhamento próximo.",
  secondaryCta: { label: "Ver catálogo", href: "#catalogo" },
  image: {
    src: "/assets/images/maquinas/hero-carregadora-cana-garra.jpg",
    alt: "Três carregadoras de cana amarelas com garra hidráulica, prontas para entrega",
  },
  /** Etiqueta "spec" sobre a imagem (ref. do produto em data/products.ts). */
  imageRef: "MAQ-001",
  imageCaption: "Equipamento agrícola",
  /** Chips sobre a imagem: a ponte entre o terreno e o escritório. */
  chips: [
    { label: "Terreno", title: "Máquinas & peças", text: "Escavadoras, carregadoras, bulldozers e mais", icon: Tractor },
    {
      label: "Escritório",
      title: "Limpeza de escritórios e edifícios",
      text: "Equipas regulares ou pontuais",
      icon: Building2,
    },
  ],
};

/** Campo de pedido rápido (hero e CTA final). */
export const quickRequest = {
  inputLabel: "O que procura?",
  inputPlaceholder: "Ex.: escavadora de rastos, retrovisor HOWO…",
  selectLabel: "Interesse",
  submitLabel: "Enviar no WhatsApp",
  interests: ["Máquina", "Peça sobressalente", "Limpeza de escritórios", "HST", "Outro"],
};

export const marqueeLabel = "Categorias e serviços";

export const marqueeItems = [
  "Escavadoras",
  "Pás carregadoras",
  "Bulldozers",
  "Motoniveladoras",
  "Carregadoras de cana",
  "Peças sobressalentes",
  "Limpeza de escritórios",
  "Limpeza de edifícios",
  "HST",
  "Recursos Humanos",
  "Contabilidade",
  "Assessoria jurídica",
];

export const servicesSection = {
  number: "01",
  eyebrow: "Serviços",
  title: "Tudo o que a sua operação precisa, num só parceiro.",
  terrainLabel: "Terreno",
  officeLabel: "Escritório",
};

export const catalogSection = {
  number: "02",
  eyebrow: "Máquinas & Peças",
  title: "Máquinas e peças disponíveis.",
  subtitle: "Preços sob consulta. Escolha o equipamento e fale connosco directamente no WhatsApp.",
  allLabel: "Todos",
  showAllLabel: "Ver tudo",
  showLessLabel: "Ver menos",
  /** Quantos itens aparecem antes de "Ver tudo". */
  initialCount: 8,
  ctaLabel: "Pedir preço no WhatsApp",
  priceOnRequest: "Preço sob consulta",
  /** Versão curta, usada no card (a etiqueta "PREÇO" já dá o contexto). */
  priceOnRequestShort: "Sob consulta",
  availability: "Sob consulta",
  emptyState: "Ainda não há itens nesta categoria. Fale connosco: podemos encontrar o que procura.",
  legalNote:
    "As marcas e modelos apresentados pertencem aos respectivos fabricantes. Disponibilidade sujeita a confirmação.",
  specLabels: { ref: "REF", category: "CATEGORIA", availability: "DISPONIBILIDADE", price: "PREÇO" },
  filterLabel: "Filtrar por categoria",
  closeLabel: "Fechar detalhes",
  resultsLabel: (count: number) => `${count} ${count === 1 ? "item encontrado" : "itens encontrados"}`,
};

export const aboutSection = {
  number: "03",
  eyebrow: "Sobre nós",
  title: "Do terreno ao escritório, uma só casa.",
  text: "A 2BS é uma empresa moçambicana que junta, numa só casa, o fornecimento de máquinas e peças sobressalentes e serviços que apoiam o dia a dia das empresas: limpeza de escritórios e edifícios, HST e serviços empresariais. Assim, os nossos clientes resolvem com um único parceiro o que antes exigia vários fornecedores.",
  image: {
    src: "/assets/images/maquinas/escavadora-xcmg-xe215g-frota.jpg",
    alt: "Frota de escavadoras XCMG XE215G amarelas alinhadas, com o logo da 2BS",
  },
  imageCaption: "Frota · Escavadoras XCMG XE215G",
  points: [
    { title: "Variedade e qualidade", text: "Máquinas, peças industriais e automotivas para diferentes necessidades." },
    { title: "Equipa multidisciplinar", text: "Pessoas com experiência técnica e empresarial, na mesma equipa." },
    { title: "Soluções completas", text: "Equipamento e serviços resolvidos com um único parceiro." },
    { title: "Eficiência e transparência", text: "Respostas rápidas e condições claras desde o primeiro contacto." },
  ],
};

export type WhyUsPoint = { title: string; text: string; icon: LucideIcon };

export const whyUsSection = {
  number: "04",
  eyebrow: "Porquê escolher-nos",
  title: "Um parceiro que conhece o terreno e a sua empresa.",
  image: {
    src: "/assets/images/maquinas/escavadora-hyundai-hx220.jpg",
    alt: "Escavadora de rastos Hyundai HX220",
  },
  points: [
    { title: "Soluções completas", text: "Máquinas, peças e serviços empresariais num só fornecedor.", icon: Layers },
    { title: "Produtos certificados e duradouros", text: "Equipamento e peças escolhidos para durar no terreno.", icon: BadgeCheck },
    { title: "Consultoria personalizada", text: "Ajudamos a escolher o equipamento ou o plano certo para si.", icon: ClipboardList },
    { title: "Cobertura nacional", text: "Atendemos clientes em todo o território moçambicano.", icon: MapPinned },
  ] satisfies WhyUsPoint[],
};

export const testimonialsSection = {
  number: "05",
  eyebrow: "Depoimentos",
  title: "O que dizem os nossos clientes.",
};

export const finalCta = {
  title: "Precisa de uma máquina, de uma peça ou de um escritório impecável?",
  text: "Diga-nos o que precisa e respondemos rapidamente pelo WhatsApp.",
  callLabel: "Ligar agora",
  image: {
    src: "/assets/images/maquinas/carregadora-sdlg-lg935l.jpg",
    alt: "Pá carregadora de rodas SDLG LG935L",
  },
};

export const footerContent = {
  description:
    "Máquinas pesadas, peças sobressalentes e serviços para empresas em Moçambique. Do terreno ao escritório.",
  quickLinksTitle: "Links rápidos",
  servicesTitle: "Serviços",
  contactsTitle: "Contactos",
  catalogLabel: "Catálogo",
  rights: "Todos os direitos reservados.",
};

export const headerContent = {
  skipToContent: "Saltar para o conteúdo",
  openMenu: "Abrir menu",
  closeMenu: "Fechar menu",
  homeLabel: "Ir para o início",
  mainNavLabel: "Principal",
  mobileNavLabel: "Menu móvel",
  mobileContactsTitle: "Contactos",
};

export const whatsappLabels = {
  header: "Falar no WhatsApp",
  floating: "Falar connosco no WhatsApp",
};
