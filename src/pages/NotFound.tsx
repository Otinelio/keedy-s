import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/ScrollReveal";

export function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 pt-24 pb-32">
      <ScrollReveal>
        <p className="label-mono text-ember">404</p>
        <h1 className="mt-4 font-display text-5xl font-light text-ivory md:text-7xl">
          Page introuvable
        </h1>
        <p className="mt-6 max-w-md font-body text-sm text-muted-foreground">
          Ce plat n&apos;est pas sur la carte. Retournez à l&apos;accueil ou parcourez le menu.
        </p>
        <Link
          to="/"
          className="mt-10 inline-block bg-ember px-8 py-3 font-body text-xs uppercase tracking-[0.1em] text-ink transition-colors duration-[180ms] hover:bg-ivory hover:text-ember"
        >
          Accueil
        </Link>
      </ScrollReveal>
    </main>
  );
}
