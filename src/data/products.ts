import type { Product, ProductCategory, ProductCategoryId } from "@/@types/Product";

const MAQUINAS = "/assets/images/maquinas";
const PECAS = "/assets/images/pecas";

/** Ordem das tabs de filtro do catálogo ("Todos" é acrescentado na UI). */
export const productCategories: ProductCategory[] = [
  { id: "escavadoras", label: "Escavadoras" },
  { id: "pas-carregadoras", label: "Pás carregadoras" },
  { id: "bulldozers", label: "Bulldozers" },
  { id: "motoniveladoras", label: "Motoniveladoras" },
  { id: "equipamento-agricola", label: "Equipamento agrícola" },
  { id: "pecas", label: "Peças sobressalentes" },
];

export function getCategoryLabel(id: ProductCategoryId): string {
  return productCategories.find((category) => category.id === id)?.label ?? id;
}

/**
 * Para acrescentar um produto, basta adicionar um objecto a este array.
 * Os primeiros itens são os que aparecem antes de "Ver tudo".
 */
export const products: Product[] = [
  {
    ref: "MAQ-001",
    name: "Carregadora de cana com garra",
    category: "equipamento-agricola",
    image: `${MAQUINAS}/hero-carregadora-cana-garra.jpg`,
    imageAlt: "Três carregadoras de cana amarelas com garra hidráulica, estacionadas lado a lado",
    shortDescription:
      "Carregadora de rodas com garra hidráulica para cana-de-açúcar, madeira e materiais a granel.",
    description:
      "Carregadora de rodas com garra hidráulica para carga de cana-de-açúcar, madeira e outros materiais a granel. Indicada para explorações agrícolas, serrações e operações de carga no campo.",
    specs: ["Rodas", "Garra hidráulica", "Uso agrícola"],
  },
  {
    ref: "MAQ-002",
    name: "Escavadora XCMG XE215G",
    category: "escavadoras",
    image: `${MAQUINAS}/escavadora-xcmg-xe215g-frota.jpg`,
    imageAlt: "Frota de escavadoras de rastos XCMG XE215G amarelas alinhadas num parque",
    shortDescription: "Escavadora de rastos para escavação, terraplenagem e movimentação de terras.",
    description:
      "Escavadora de rastos para escavação, terraplenagem e movimentação de terras. Uma opção versátil para obras de construção civil, abertura de valas e preparação de terrenos.",
    specs: ["Rastos", "Lança e balde"],
  },
  {
    ref: "MAQ-003",
    name: "Escavadora CAT 320",
    category: "escavadoras",
    image: `${MAQUINAS}/escavadora-cat-320.jpg`,
    imageAlt: "Escavadora de rastos CAT 320 amarela",
    shortDescription: "Escavadora de rastos para escavação e movimentação de terras em obra.",
    description:
      "Escavadora de rastos para escavação, carga de camiões e movimentação de terras. Adequada a obras de construção, infra-estruturas e trabalhos de terraplenagem.",
    specs: ["Rastos", "Lança e balde"],
  },
  {
    ref: "MAQ-004",
    name: "Pá carregadora SDLG LG935L",
    category: "pas-carregadoras",
    image: `${MAQUINAS}/carregadora-sdlg-lg935l.jpg`,
    imageAlt: "Pá carregadora de rodas SDLG LG935L",
    shortDescription: "Pá carregadora de rodas para carga e movimentação de materiais.",
    description:
      "Pá carregadora de rodas para carga e movimentação de materiais em obras, pedreiras e armazéns. Ágil em estaleiro e eficaz na carga de camiões.",
    specs: ["Rodas", "Balde frontal"],
  },
  {
    ref: "MAQ-005",
    name: "Bulldozer Shantui SD13",
    category: "bulldozers",
    image: `${MAQUINAS}/bulldozer-shantui-sd13.jpg`,
    imageAlt: "Bulldozer de rastos Shantui SD13 com lâmina frontal",
    shortDescription: "Bulldozer de rastos com lâmina frontal para terraplenagem e abertura de vias.",
    description:
      "Bulldozer de rastos com lâmina frontal para terraplenagem, abertura de vias e limpeza de terrenos. Indicado para trabalhos pesados de empurrar e espalhar material.",
    specs: ["Rastos", "Lâmina frontal"],
  },
  {
    ref: "MAQ-006",
    name: "Motoniveladora XCMG",
    category: "motoniveladoras",
    image: `${MAQUINAS}/motoniveladora-xcmg.jpg`,
    imageAlt: "Motoniveladora XCMG amarela",
    shortDescription: "Motoniveladora para nivelamento e manutenção de estradas e plataformas.",
    description:
      "Motoniveladora para nivelamento e manutenção de estradas, picadas e plataformas. Ideal para acabamento de terraplenagens e manutenção de vias de terra batida.",
    specs: ["Rodas", "Lâmina niveladora"],
  },
  {
    ref: "PEC-001",
    name: "Espelho retrovisor",
    category: "pecas",
    image: `${PECAS}/espelho-retrovisor.jpg`,
    imageAlt: "Espelho retrovisor montado na cabine de um camião",
    shortDescription: "Espelho retrovisor para camiões Sinotruk HOWO.",
    description:
      "Espelho retrovisor de substituição para camiões Sinotruk HOWO. Fale connosco para confirmar a compatibilidade com o seu modelo.",
    specs: ["Sinotruk HOWO"],
    price: 5000,
  },
  {
    ref: "PEC-002",
    name: "Tubo de escape",
    category: "pecas",
    image: `${PECAS}/tubo-de-escape.jpg`,
    imageAlt: "Tubo de escape visto por baixo de uma viatura",
    shortDescription: "Tubo de escape de substituição para várias viaturas.",
    description:
      "Tubo de escape de substituição para várias viaturas. Indique-nos a marca e o modelo para confirmarmos a compatibilidade.",
    specs: ["Várias viaturas"],
    price: 7000,
  },
  {
    ref: "MAQ-007",
    name: "Escavadora Komatsu PC200",
    category: "escavadoras",
    image: `${MAQUINAS}/escavadora-komatsu-pc200.jpg`,
    imageAlt: "Escavadora de rastos Komatsu PC200",
    shortDescription: "Escavadora de rastos para escavação de valas, fundações e terraplenagem.",
    description:
      "Escavadora de rastos para escavação de valas e fundações, terraplenagem e movimentação de terras em obras de média e grande dimensão.",
    specs: ["Rastos", "Lança e balde"],
  },
  {
    ref: "MAQ-008",
    name: "Escavadora SANY SY215C",
    category: "escavadoras",
    image: `${MAQUINAS}/escavadora-sany-sy215c.jpg`,
    imageAlt: "Escavadora de rastos SANY SY215C",
    shortDescription: "Escavadora de rastos para obra, terraplenagem e carga de material.",
    description:
      "Escavadora de rastos para escavação, carga de material e terraplenagem. Uma escolha sólida para empreiteiros e obras de infra-estrutura.",
    specs: ["Rastos", "Lança e balde"],
  },
  {
    ref: "MAQ-009",
    name: "Escavadora Hyundai HX220",
    category: "escavadoras",
    image: `${MAQUINAS}/escavadora-hyundai-hx220.jpg`,
    imageAlt: "Escavadora de rastos Hyundai HX220",
    shortDescription: "Escavadora de rastos para escavação e movimentação de terras.",
    description:
      "Escavadora de rastos para escavação, abertura de valas e movimentação de terras em obras de construção e infra-estrutura.",
    specs: ["Rastos", "Lança e balde"],
  },
  {
    ref: "MAQ-010",
    name: "Escavadora Doosan DX300LC",
    category: "escavadoras",
    image: `${MAQUINAS}/escavadora-doosan-dx300lc.jpg`,
    imageAlt: "Escavadora de rastos Doosan DX300LC laranja",
    shortDescription: "Escavadora de rastos de maior porte para trabalhos exigentes.",
    description:
      "Escavadora de rastos de maior porte para escavação, carga e movimentação de terras em trabalhos exigentes, pedreiras e grandes obras.",
    specs: ["Rastos", "Lança e balde"],
  },
  {
    ref: "MAQ-011",
    name: "Pá carregadora LiuGong ZL50GN",
    category: "pas-carregadoras",
    image: `${MAQUINAS}/carregadora-liugong-zl50gn.jpg`,
    imageAlt: "Pá carregadora de rodas LiuGong ZL50GN",
    shortDescription: "Pá carregadora de rodas para obras, pedreiras e armazéns.",
    description:
      "Pá carregadora de rodas para carga e movimentação de materiais em obras, pedreiras e armazéns. Robusta para ciclos de carga contínuos.",
    specs: ["Rodas", "Balde frontal"],
  },
  {
    ref: "PEC-003",
    name: "Caixa de ferramentas",
    category: "pecas",
    image: `${PECAS}/caixa-de-ferramentas.jpg`,
    imageAlt: "Caixa de ferramentas aberta com alicate, martelo, chaves de fendas e nível",
    shortDescription: "Caixa de ferramentas multiusos para oficina e manutenção.",
    description:
      "Caixa de ferramentas multiusos com alicates, martelo, chaves de fendas, nível e acessórios. Prática para oficina, viatura e manutenção no terreno.",
    specs: ["Multiusos"],
    price: 2300,
  },
  {
    ref: "PEC-004",
    name: "Cubos de travão",
    category: "pecas",
    image: `${PECAS}/cubos-de-travao.jpg`,
    imageAlt: "Disco e cubo de travão com pinça montados numa viatura",
    shortDescription: "Cubos de travão de substituição para várias viaturas.",
    description:
      "Cubos de travão de substituição para várias viaturas. Indique-nos a marca e o modelo para confirmarmos a compatibilidade e a disponibilidade.",
    specs: ["Várias viaturas"],
    // TODO: confirmar preço com o cliente (no site antigo esta peça aparecia como "Espelho retrovisor").
  },
];
