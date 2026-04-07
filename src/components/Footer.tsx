import { Link } from "react-router-dom";
import logo from "@/assets/logo_Keedy's.png";

const nav = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/cocktails", label: "Cocktails" },
  { to: "/a-propos", label: "À propos" },
  { to: "/reservation", label: "Réserver" },
] as const;

export function Footer() {
  return (
    <footer
      className="mt-auto py-16 text-ivory"
      style={{ backgroundColor: "hsl(30, 35%, 3%)" }}
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <img src={logo} alt="Keedy's" className="h-20 w-auto" />
            <p className="mt-2 font-body text-xs text-ivory/50">
              By Le Phénicien · Lomé, Togo
            </p>
          </div>
          <nav className="flex flex-col gap-2">
            {nav.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="font-body text-xs uppercase tracking-[0.15em] text-ivory/70 transition-colors duration-150 hover:text-ivory"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="space-y-3 font-body text-sm text-ivory/80">
            <p>+228 70 80 81 81</p>
            <p className="text-ivory/60">07h00 — 00h00, tous les jours</p>
            <p className="text-ivory/60">Route pavée face à la Cité Millenium</p>
            <div className="flex gap-4 pt-2">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="text-ivory/50 transition duration-150 hover:-translate-y-0.5 hover:text-ivory"
                aria-label="Instagram"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zM17.5 6.5a1 1 0 1 1-1 1 1 1 0 0 1 1-1z" />
                </svg>
              </a>
              <a
                href="https://wa.me/22870808181"
                target="_blank"
                rel="noreferrer"
                className="text-ivory/50 transition duration-150 hover:-translate-y-0.5 hover:text-ivory"
                aria-label="WhatsApp"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M20.5 12.2c0 4.5-3.7 8.2-8.2 8.2a8.2 8.2 0 0 1-4.2-1.1L3.5 21l1.8-4.4a8.1 8.1 0 0 1-1.3-4.4c0-4.5 3.7-8.2 8.2-8.2s8.3 3.7 8.3 8.2zM12 4.3a7.8 7.8 0 0 0-6.6 11.8l.1.2-.9 2.1 2.2-.6.2.1a7.8 7.8 0 1 0 5.2-13.8zm4.5 10.9c-.2.6-1.2 1.1-1.7 1.1s-1 0-2.8-.9c-2.4-1-4-3.3-4.1-3.4s-1-1.4-1-2.7.6-1.9.8-2.2.4-.5.8-.5h.6s.6 0 .9.4.6 1.3.6 1.3.1.3 0 .5-.2.5-.4.7-.3.5-.1.7.7 1.1 1.5 2.1 1.7 2.3.2.3.5.2.7-.2 1-.5 1.2-.7 1.2-.5.7-.2 1.2.1 1.3.4.4.6.4 1.1.2 1.2z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-ivory/10 pt-6">
          <p className="text-[11px] text-ivory/30">
            © 2026 Keedy&apos;s by Le Phénicien · Route pavée face à la Cité
            Millenium · +228 70 80 81 81
          </p>
        </div>
      </div>
    </footer>
  );
}
