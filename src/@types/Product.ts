export type ProductCategoryId =
  | "escavadoras"
  | "pas-carregadoras"
  | "bulldozers"
  | "motoniveladoras"
  | "equipamento-agricola"
  | "pecas";

export type ProductCategory = {
  id: ProductCategoryId;
  label: string;
};

export type Product = {
  /** Referência interna, usada na mensagem do WhatsApp (ex.: MAQ-001, PEC-001). */
  ref: string;
  name: string;
  category: ProductCategoryId;
  image: string;
  /** Texto alternativo descritivo, em português. */
  imageAlt: string;
  /** `object-position` CSS, para imagens em que o enquadramento importa. */
  imagePosition?: string;
  /** 1 a 2 linhas, mostrado no card. */
  shortDescription: string;
  /** Texto completo, mostrado no modal. */
  description: string;
  /** Só informação genérica e verdadeira. Não inventar potências, pesos ou anos. */
  specs: string[];
  /** Preço em MZN. Se não existir, mostra "Preço sob consulta". */
  price?: number;
};
