import { useMemo, useState } from "react";
import { images } from "@/assets/images";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useCart } from "@/contexts/CartContext";
import { menuCategories, menuItems, type MenuCategory } from "@/data/menu";
import { toast } from "sonner";

export function MenuPage() {
  const [cat, setCat] = useState<MenuCategory>("Tout");
  const { addItem } = useCart();

  const filtered = useMemo(
    () =>
      cat === "Tout" ? menuItems : menuItems.filter((i) => i.category === cat),
    [cat]
  );

  const onAdd = (item: (typeof menuItems)[number]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
    });
    toast.success(`${item.name} ajouté`);
  };

  return (
    <main className="min-h-screen bg-ink pt-28 pb-20">
      <div className="overflow-hidden px-6 md:px-12">
        <ScrollReveal>
          <h1 className="whitespace-nowrap font-display text-[clamp(3rem,12vw,96px)] font-light uppercase tracking-[-0.02em] text-ivory">
            Notre Carte
          </h1>
        </ScrollReveal>
      </div>

      <div className="sticky top-[72px] z-40 border-b border-ember/30 bg-ink/95 px-6 backdrop-blur-md md:px-12">
        <div className="mx-auto flex max-w-[1400px] gap-6 overflow-x-auto py-4">
          {menuCategories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`label-mono shrink-0 text-sm transition-colors duration-150 ${
                c === cat
                  ? "text-ember flame-pulse"
                  : "text-ivory/60 hover:text-ivory"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="h-px bg-ember/30" />
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-x-8 gap-y-12 px-6 pt-16 md:grid-cols-2 md:px-12">
        {filtered.map((item, i) => (
          <ScrollReveal key={item.id} delay={(i % 4) * 0.08}>
            <article className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="group relative aspect-square w-full max-w-[320px] shrink-0 overflow-hidden">
                <div className="photo-treatment h-full w-full">
                  <img
                    src={images[item.imageKey]}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-[1.08]"
                    data-cursor="view"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-[400ms] group-hover:bg-ink/25" />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-2xl font-semibold text-ivory">
                  {item.name}
                </h2>
                <p className="mt-2 line-clamp-2 font-body text-sm leading-[1.75] tracking-[0.01em] text-ivory/65">
                  {item.description}
                </p>
                <p className="mt-3 font-display text-xl italic text-ember">
                  {item.price} FCFA
                </p>
                <button
                  type="button"
                  onClick={() => onAdd(item)}
                  className="mt-4 border border-border px-4 py-2 font-body text-xs uppercase tracking-[0.1em] text-ivory transition-colors duration-[180ms] hover:border-ember hover:bg-ember hover:text-ink"
                >
                  + Ajouter
                </button>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </main>
  );
}
