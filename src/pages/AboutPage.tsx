import { images } from "@/assets/images";
import { ScrollReveal } from "@/components/ScrollReveal";
import aProposBg from "@/assets/A_propos_bg.png";

const mapSrc =
  "https://www.google.com/maps?q=Lom%C3%A9+Cit%C3%A9+Millenium&z=15&output=embed";

export function AboutPage() {
  return (
    <main className="bg-ink pt-0">
      <section className="relative min-h-screen w-full">
        <div className="photo-treatment absolute inset-0">
          <img
            src={aProposBg}
            alt="Mains de chef en cuisine, lumière chaude et préparation soignée"
            className="h-full w-full object-cover"
            data-cursor="view"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
        <div className="relative z-10 flex min-h-screen items-end px-6 pb-20 md:px-16">
          <ScrollReveal>
            <h1 className="font-display text-5xl font-light text-ivory md:text-7xl">
              Depuis Lomé.
              <br />
              Pour Lomé.
            </h1>
          </ScrollReveal>
        </div>
      </section>

      <section className="grid gap-12 px-6 py-24 md:grid-cols-2 md:gap-16 md:px-16">
        <ScrollReveal>
          <p className="max-w-[45ch] font-body text-[15px] leading-[1.75] text-ivory/80">
            Lomé mérite une table qui ne fait aucun compromis : produits choisis, cuissons
            maîtrisées, assiettes nettes. Keedy&apos;s incarne cette exigence au quotidien —
            un service attentif, une carte qui voyage, et le goût du détail dans chaque
            assiette et chaque verre.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <p className="max-w-[45ch] font-body text-[15px] leading-[1.75] text-ivory/80">
            Fondé par Habib Keedy sous l&apos;enseigne Le Phénicien, le restaurant s&apos;inscrit
            dans une lignée méditerranéenne et internationale, nourrie par les marchés locaux
            et les saisons du golfe. Une maison ouverte, du petit-déjeuner à minuit.
          </p>
        </ScrollReveal>
      </section>

      <section className="bg-sand">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:grid-cols-2 md:items-stretch md:gap-16 md:px-12">
          <ScrollReveal>
            <p className="label-mono text-ember">INFORMATIONS</p>
            <div className="mt-8 space-y-6 font-body text-sm text-ivory">
              <div>
                <p>Route pavée face à la Cité Millenium</p>
                <p>Lomé, Togo</p>
              </div>
              <div className="h-px bg-ember/30" />
              <p>+228 70 80 81 81</p>
              <div className="h-px bg-ember/30" />
              <p>Ouvert tous les jours · 07h00 — 00h00</p>
              <div className="h-px bg-ember/30" />
              <a
                href="https://www.instagram.com/"
                className="inline-block text-ember transition-colors hover:text-ivory"
                target="_blank"
                rel="noreferrer"
              >
                Instagram — @keedys
              </a>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.08}>
            <div
              className="relative min-h-[320px] w-full overflow-hidden md:min-h-[400px]"
              style={{
                clipPath: "polygon(0 0, 100% 5%, 100% 100%, 5% 95%)",
              }}
            >
              <iframe
                title="Carte — Keedy's Lomé"
                src={mapSrc}
                className="h-full w-full border-0"
                style={{
                  filter: "invert(0.9) hue-rotate(180deg) saturate(0.3)",
                  minHeight: "360px",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
