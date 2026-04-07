import { motion, useMotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { images } from "@/assets/images";
import { ScrollReveal } from "@/components/ScrollReveal";
import { openWhatsApp } from "@/lib/whatsapp";
import accueilImage from "@/assets/accueil_image.png";

const signatures = [
  {
    title: "Le Smash Keedy's",
    img: images.burger,
    desc: "Double steak, cheddar fondu, oignons caramélisés, sauce maison",
    offset: 0,
  },
  {
    title: "Spaghetti Aglio Olio",
    img: images.pasta,
    desc: "Ail confit, piment doux, huile d'olive première pression, parmesan 24 mois",
    offset: 40,
  },
  {
    title: "Old Fashioned Lomé",
    img: images.cocktail,
    desc: "Bourbon, bitter angostura, sirop de canne local, zeste d'orange flambé",
    offset: 20,
  },
] as const;

export function HomePage() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      target.current.x = ((e.clientX - cx) / Math.max(cx, 1)) * 8;
      target.current.y = ((e.clientY - cy) / Math.max(cy, 1)) * 8;
    };
    const loop = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;
      x.set(current.current.x);
      y.set(current.current.y);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, [x, y]);

  return (
    <main className="bg-ink pt-[72px] md:pt-[72px]">
      <section className="flex min-h-screen flex-col md:flex-row">
        <div className="flex w-full flex-col justify-center px-6 py-16 md:w-[65%] md:px-16">
          <ScrollReveal delay={0}>
            <p className="label-mono text-muted-foreground">
              LOMÉ · TOGO · 07H00 — 00H00
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.08} className="mt-6">
            <h1 className="font-display text-6xl font-light uppercase leading-[0.9] tracking-[-0.02em] text-ivory sm:text-8xl xl:text-[120px]">
              LA FAIM
              <br />
              N&apos;ATTEND
              <br />
              PAS.
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.16} className="mt-6">
            <p className="font-body text-lg leading-[1.75] tracking-[0.01em] text-muted-foreground">
              Cuisine internationale. Cocktails maison. Commandez sur WhatsApp.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.24} className="mt-10 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => openWhatsApp("Bonjour Keedy's 👋")}
              className="bg-ember px-8 py-4 font-body text-xs uppercase tracking-[0.1em] text-ink transition-colors duration-[180ms] hover:bg-ivory hover:text-ember"
            >
              Commander maintenant →
            </button>
            <Link
              to="/menu"
              className="inline-flex items-center font-body text-ivory transition-transform duration-150 hover:translate-x-[2px]"
            >
              Voir le menu ↓
            </Link>
          </ScrollReveal>
        </div>

        <div className="relative hidden min-h-[40vh] w-full md:block md:min-h-[80vh] md:w-[35%]">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-ink via-ink/40 to-transparent" />
          <motion.div
            className="relative h-full w-full overflow-hidden"
            style={{ x, y }}
          >
            <div
              className="photo-treatment relative h-full w-full"
              style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)" }}
            >
              <img
                src={accueilImage}
                alt="Table de restaurant tamisée, plats et lumière ambrée"
                className="h-full w-full object-cover"
                data-cursor="view"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </motion.div>
        </div>

        <div className="relative h-[50vh] w-full md:hidden">
          <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
          <div className="photo-treatment relative h-full w-full">
            <img
              src={accueilImage}
              alt="Table de restaurant tamisée, plats et lumière ambrée"
              className="h-full w-full object-cover"
              data-cursor="view"
              loading="eager"
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-24 md:px-16">
        <ScrollReveal>
          <p className="label-mono text-ember">NOS SIGNATURES</p>
          <h2 className="mt-4 font-display text-4xl font-semibold text-ivory md:text-6xl">
            Les incontournables
          </h2>
        </ScrollReveal>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {signatures.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.08}>
              <article style={{ marginTop: s.offset }}>
                <div className="group relative aspect-[3/4] overflow-hidden">
                  <div className="photo-treatment h-full w-full">
                    <img
                      src={s.img}
                      alt={s.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-[1.04]"
                      data-cursor="view"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-ink/0 transition-colors duration-[400ms] group-hover:bg-ink/25" />
                </div>
                <h3 className="relative z-10 -mt-8 font-display text-3xl italic text-ivory md:text-5xl">
                  {s.title}
                </h3>
                <p className="mt-4 font-body text-sm leading-[1.75] tracking-[0.01em] text-muted-foreground">
                  {s.desc}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-sand py-24">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 text-center md:grid-cols-3 md:px-12">
          {[
            { n: "07H00", l: "Ouverture chaque matin" },
            { n: "+228", l: "Indicatif du Togo" },
            { n: "∞", l: "Saveurs à découvrir" },
          ].map((c, i) => (
            <ScrollReveal key={c.n} delay={i * 0.08}>
              <p className="font-display text-[96px] font-light leading-none text-ember">{c.n}</p>
              <p className="mt-4 font-body text-sm text-ivory">{c.l}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
}
