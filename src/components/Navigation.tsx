import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { openWhatsApp } from "@/lib/whatsapp";
import logo from "@/assets/logo_Keedy's.png";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/menu", label: "Menu" },
  { to: "/cocktails", label: "Cocktails" },
  { to: "/a-propos", label: "À propos" },
  { to: "/reservation", label: "Réserver" },
] as const;

function BagIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d="M6 7h15l-1.5 12H7.5L6 7z" />
      <path d="M9 7V5a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalItems } = useCart();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const order = () => openWhatsApp("Bonjour Keedy's 👋");

  const navH = scrolled ? "h-[52px]" : "h-[72px]";

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[100] border-b border-border/40 bg-ink/90 backdrop-blur-[12px] transition-[height] duration-300 ${navH}`}
      >
        <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-6 md:px-12">
          <Link
            to="/"
            className="flex items-center transition-transform duration-150 hover:translate-x-[2px]"
          >
            <img src={logo} alt="Keedy's" className="h-12 w-auto" />
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="group relative font-body text-xs uppercase tracking-[0.15em] text-ivory transition-transform duration-150 hover:translate-x-[2px]"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ember transition-transform duration-[120ms] ease-out group-hover:scale-x-100" />
              </Link>
            ))}
            {totalItems > 0 && (
              <Link
                to="/reservation"
                className="relative text-ivory transition-transform duration-150 hover:translate-x-[2px]"
                aria-label="Panier"
              >
                <BagIcon className="h-5 w-5" />
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center bg-ember px-0.5 font-body text-[9px] text-ink">
                  {totalItems}
                </span>
              </Link>
            )}
            <button
              type="button"
              onClick={order}
              className="bg-ember px-4 py-2 font-body text-xs uppercase text-ink transition-colors duration-[180ms] hover:bg-ivory hover:text-ember"
            >
              Commander →
            </button>
          </nav>

          <button
            type="button"
            className="flex flex-col gap-[5px] md:hidden"
            aria-label="Menu"
            onClick={() => setMobileOpen(true)}
          >
            <span className="h-[1.5px] w-6 bg-ivory" />
            <span className="h-[1.5px] w-6 bg-ivory" />
            <span className="h-[1.5px] w-6 bg-ivory" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[150] bg-sand md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              className="absolute right-6 top-6 font-display text-3xl text-ivory"
              onClick={() => setMobileOpen(false)}
              aria-label="Fermer"
            >
              ×
            </button>
            <nav className="flex h-full flex-col justify-center gap-6 px-8">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={l.to}
                    className="block font-display text-5xl font-light text-ivory"
                    onClick={() => setMobileOpen(false)}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="absolute bottom-10 left-0 right-0 px-8">
              <button
                type="button"
                onClick={order}
                className="w-full bg-ember py-4 font-body text-xs uppercase text-ink"
              >
                Commander →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
