"use client";

import { ChevronDown } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useMemo, useRef, useState } from "react";
import type { Product, ProductCategoryId } from "@/@types/Product";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import FilterTabs, { type FilterOption } from "@/components/ui/FilterTabs";
import ProductCard from "@/components/ui/ProductCard";
import ProductModal from "@/components/ui/ProductModal";
import SectionHeading from "@/components/ui/SectionHeading";
import { catalogSection } from "@/data/content";
import { productCategories, products } from "@/data/products";
import { revealViewport, useRevealVariants } from "@/lib/motion";

type Filter = ProductCategoryId | "todos";

export default function Catalog() {
  const [filter, setFilter] = useState<Filter>("todos");
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  // `animate` (e não `whileInView`) para que os cards que entram ao filtrar herdem o estado "show".
  const gridInView = useInView(gridRef, revealViewport);
  const { container, item, shouldReduceMotion } = useRevealVariants(0.06);

  // Só mostra categorias que têm produtos.
  const filterOptions = useMemo<FilterOption<Filter>[]>(
    () => [
      { id: "todos", label: catalogSection.allLabel, count: products.length },
      ...productCategories
        .map((category) => ({
          id: category.id,
          label: category.label,
          count: products.filter((product) => product.category === category.id).length,
        }))
        .filter((option) => option.count > 0),
    ],
    [],
  );

  const filtered = filter === "todos" ? products : products.filter((product) => product.category === filter);
  const hasMore = filtered.length > catalogSection.initialCount;
  const visible = showAll ? filtered : filtered.slice(0, catalogSection.initialCount);

  function toggleShowAll() {
    if (showAll) {
      // Ao recolher, volta ao topo do catálogo para não deixar o utilizador perdido.
      sectionRef.current?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
    setShowAll((value) => !value);
  }

  return (
    <section
      id="catalogo"
      ref={sectionRef}
      aria-labelledby="catalogo-title"
      className="border-t border-concrete-200 bg-white py-20 sm:py-28"
    >
      <Container>
        <SectionHeading
          number={catalogSection.number}
          eyebrow={catalogSection.eyebrow}
          title={catalogSection.title}
          titleId="catalogo-title"
          description={catalogSection.subtitle}
        />

        <div className="mt-10">
          <FilterTabs
            options={filterOptions}
            value={filter}
            onChange={setFilter}
            label={catalogSection.filterLabel}
            layoutId="catalog-filter"
          />
        </div>

        <p role="status" className="sr-only">
          {catalogSection.resultsLabel(filtered.length)}
        </p>

        {/* `key={filter}`: a grelha é remontada ao mudar de filtro e os cards entram em sequência. */}
        <motion.ul
          key={filter}
          ref={gridRef}
          variants={container}
          initial="hidden"
          animate={gridInView ? "show" : "hidden"}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5 xl:grid-cols-4"
        >
          {visible.map((product) => (
            <motion.li key={product.ref} variants={item}>
              <ProductCard product={product} onOpen={setSelected} />
            </motion.li>
          ))}
        </motion.ul>

        {visible.length === 0 && (
          <p className="mt-8 border border-dashed border-concrete-200 p-8 text-center text-steel">
            {catalogSection.emptyState}
          </p>
        )}

        <div className="mt-10 flex flex-col items-center gap-6 border-t border-concrete-200 pt-8 sm:flex-row sm:justify-between">
          <p className="max-w-xl text-center text-xs text-steel sm:text-left">{catalogSection.legalNote}</p>
          {hasMore && (
            <Button variant="outline" onClick={toggleShowAll} aria-expanded={showAll} className="group shrink-0">
              {showAll ? catalogSection.showLessLabel : `${catalogSection.showAllLabel} (${filtered.length})`}
              <ChevronDown
                aria-hidden
                className={`size-4 transition-transform duration-300 ${showAll ? "rotate-180" : "group-hover:translate-y-0.5"}`}
              />
            </Button>
          )}
        </div>
      </Container>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
