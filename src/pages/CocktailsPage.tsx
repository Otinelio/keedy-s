import { images } from "@/assets/images";
import { ScrollReveal } from "@/components/ScrollReveal";

const copy = [
  "Chaque verre naît d’un équilibre obsessionnel : le bon glaçon, le bon verre, le bon geste. Chez Keedy’s, le bar prolonge la cuisine — précis, généreux, jamais bruyant.",
  "Nos cocktails puisent dans les épices du marché, les agrumes du golfe et les spiritueux choisis pour leur caractère. Rien n’est laissé au hasard, du zeste flambé au sirop maison.",
  "Le soir, la lumière baisse, les verres s’alignent : c’est l’art du détail, servi simplement, pour Lomé.",
];

const cocktails = [
  {
    name: "Old Fashioned Lomé",
    desc: "Bourbon, bitter, sirop de canne local, zeste d’orange flambé",
  },
  {
    name: "Negroni Phénicien",
    desc: "Gin, campari, vermouth rouge, écorce d’orange",
  },
  {
    name: "Daiquiri Tropical",
    desc: "Rhum blanc, citron vert, sirop de mangue",
  },
  {
    name: "Espresso Martini",
    desc: "Vodka, Kahlúa, espresso fraîchement tiré",
  },
  {
    name: "Mojito Basilic",
    desc: "Rhum, basilic frais, citron vert, eau gazeuse",
  },
  {
    name: "Sunset Lomé",
    desc: "Tequila, jus d’orange sanguine, grenadine maison",
  },
] as const;

const marquee =
  "· SHAKEN NOT STIRRED · L'ART COMMENCE PAR LE DÉTAIL · LOMÉ · KEEDY'S · COCKTAILS MAISON · ";

function CocktailBlock({
  name,
  desc,
}: {
  name: string;
  desc: string;
}) {
  return (
    <div className="group py-4">
      <h3 className="font-display text-2xl font-semibold text-ink">{name}</h3>
      <p className="max-h-0 overflow-hidden font-body text-[15px] leading-[1.75] text-ink/0 opacity-0 transition-all duration-200 group-hover:max-h-40 group-hover:text-ink/60 group-hover:opacity-100">
        {desc}
      </p>
    </div>
  );
}

function EditorialImg({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[2/3] w-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover grayscale"
      />
      <div className="pointer-events-none absolute inset-0 bg-ember/20 mix-blend-multiply" />
    </div>
  );
}

export function CocktailsPage() {
  const mid = cocktails.slice(0, 3);
  const right = cocktails.slice(3, 6);

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <main className="pb-0 pt-28">
        <div className="px-6 md:px-12">
          <ScrollReveal>
            <h1 className="text-right font-display text-[clamp(3rem,10vw,96px)] font-light uppercase leading-[0.9] text-ink">
              L&apos;ART DU
              <br />
              DÉTAIL.
            </h1>
          </ScrollReveal>

          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,3fr)_minmax(0,3fr)] md:gap-8">
            <div className="flex flex-col gap-8">
              {copy.map((p, i) => (
                <ScrollReveal key={i} delay={i * 0.08}>
                  <p className="font-body text-[15px] leading-[1.75] text-ink/80">{p}</p>
                </ScrollReveal>
              ))}
            </div>

            <div className="flex flex-col gap-6">
              <ScrollReveal>
                <EditorialImg
                  src={images.cocktail}
                  alt="Cocktail artisanal dans un verre ambré"
                />
              </ScrollReveal>
              {mid.map((c, i) => (
                <ScrollReveal key={c.name} delay={0.06 * (i + 1)}>
                  <CocktailBlock name={c.name} desc={c.desc} />
                </ScrollReveal>
              ))}
            </div>

            <div className="flex flex-col gap-6">
              {right.map((c, i) => (
                <ScrollReveal key={c.name} delay={0.06 * i}>
                  <CocktailBlock name={c.name} desc={c.desc} />
                </ScrollReveal>
              ))}
              <ScrollReveal delay={0.2}>
                <EditorialImg
                  src={images.cocktail2}
                  alt="Versement élégant d’un cocktail au bar"
                />
              </ScrollReveal>
            </div>
          </div>
        </div>

        <div className="mt-24 overflow-hidden bg-ink py-3">
          <div className="marquee flex w-max whitespace-nowrap font-body text-[11px] uppercase tracking-[0.15em] text-ivory/60">
            <span className="pr-8">
              {marquee}
              {marquee}
              {marquee}
            </span>
            <span className="pr-8" aria-hidden>
              {marquee}
              {marquee}
              {marquee}
            </span>
          </div>
        </div>
      </main>
    </div>
  );
}
