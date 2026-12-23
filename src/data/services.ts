import type { Service } from "@/@types/Service";
import {
  Briefcase,
  Calculator,
  HardHat,
  Scale,
  Sparkles,
  Tractor,
  Users,
} from "lucide-react";

/**
 * Serviços na ordem de prioridade definida pelo cliente.
 * - `featured`: cards principais do bento (o 1.º é o maior, o 2.º o segundo maior).
 * - `secondary`: agrupados no bloco "Serviços empresariais".
 *   O cliente ainda vai confirmar estes: para remover, basta apagar o objecto.
 */
export const services: Service[] = [
  {
    id: "maquinas-pecas",
    tier: "featured",
    area: "terreno",
    title: "Venda de máquinas e peças sobressalentes",
    description:
      "Máquinas pesadas para construção, agricultura e indústria, e peças sobressalentes para manter o seu equipamento a trabalhar. Ajudamos a escolher o equipamento certo para cada obra.",
    icon: Tractor,
    image: "/assets/images/maquinas/escavadora-cat-320.jpg",
    imageAlt: "Escavadora de rastos CAT 320 amarela",
    cta: { type: "anchor", label: "Ver catálogo", href: "#catalogo" },
  },
  {
    id: "limpeza",
    tier: "featured",
    area: "escritorio",
    title: "Limpeza de escritórios e edifícios",
    description:
      "Limpeza regular ou pontual de escritórios, edifícios e espaços comerciais, com equipas organizadas e planos à medida do seu espaço.",
    icon: Sparkles,
    image: "/assets/images/servicos/limpeza-escritorios.jpg",
    imageAlt: "Homem limpando mesa",
    cta: {
      type: "whatsapp",
      label: "Pedir orçamento",
      subject: "limpeza de escritórios e edifícios",
    },
  },
  {
    id: "hst",
    tier: "featured",
    area: "escritorio",
    title: "HST – Higiene e Segurança no Trabalho",
    description:
      "Consultoria e formações para ambientes de trabalho mais seguros e em conformidade.",
    icon: HardHat,
    image: "/assets/images/servicos/hst.jpg",
    imageAlt: "Luvas, capacete e colete",
    cta: {
      type: "whatsapp",
      label: "Falar sobre HST",
      subject: "consultoria e formações em HST",
    },
  },
  {
    id: "recursos-humanos",
    tier: "secondary",
    area: "escritorio",
    title: "Recursos Humanos",
    description: "Recrutamento, gestão e capacitação de pessoal.",
    icon: Users,
  },
  {
    id: "contabilidade",
    tier: "secondary",
    area: "escritorio",
    title: "Contabilidade e Gestão Empresarial",
    description: "Controlo financeiro, fiscal e estratégico.",
    icon: Calculator,
  },
  {
    id: "juridico",
    tier: "secondary",
    area: "escritorio",
    title: "Serviços Jurídicos",
    description: "Assessoria e acompanhamento legal para empresas.",
    icon: Scale,
  },
];

/** Bloco que agrupa os serviços `secondary`. */
export const secondaryServicesGroup = {
  title: "Serviços empresariais",
  description: "Apoio complementar para a gestão do dia a dia da sua empresa.",
  icon: Briefcase,
  image: "/assets/images/servicos/servicos-empresariais.jpg",
  imageAlt: "Serviços empresariais",
  cta: {
    label: "Pedir informações",
    subject: "serviços empresariais (RH, contabilidade ou jurídico)",
  },
};

export const featuredServices = services.filter(
  (service) => service.tier === "featured",
);
export const secondaryServices = services.filter(
  (service) => service.tier === "secondary",
);
