import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { buildOrderMessage, buildReservationMessage, openWhatsApp } from "@/lib/whatsapp";
import { toast } from "sonner";

const field =
  "w-full border border-border bg-transparent p-3 font-body text-sm text-ivory placeholder:text-muted-foreground focus:border-ember focus:outline-none";

export function ReservationPage() {
  const { items } = useCart();
  const [shrinkPhone, setShrinkPhone] = useState(false);

  const [orderName, setOrderName] = useState("");
  const [orderTime, setOrderTime] = useState("");

  const [resName, setResName] = useState("");
  const [resDate, setResDate] = useState("");
  const [resTime, setResTime] = useState("");
  const [guests, setGuests] = useState(2);

  useEffect(() => {
    const t = window.setTimeout(() => setShrinkPhone(true), 500);
    return () => clearTimeout(t);
  }, []);

  const sendOrder = () => {
    if (!items.length) {
      toast.error("Panier vide");
      return;
    }
    if (!orderName.trim() || !orderTime.trim()) {
      toast.error("Indiquez prénom et heure");
      return;
    }
    openWhatsApp(
      buildOrderMessage(
        items.map((i) => ({ name: i.name, quantity: i.quantity })),
        orderName.trim(),
        orderTime.trim()
      )
    );
  };

  const sendReservation = () => {
    if (!resName.trim() || !resDate || !resTime) {
      toast.error("Complétez le formulaire de réservation");
      return;
    }
    openWhatsApp(
      buildReservationMessage(guests, resDate, resTime, resName.trim())
    );
  };

  return (
    <main className="min-h-screen bg-ink px-6 pb-24 pt-32 md:px-12">
      <div className="mx-auto max-w-[1100px]">
        <motion.p
          className={`font-display text-ember transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            shrinkPhone ? "text-sm md:text-sm" : "text-5xl md:text-6xl"
          }`}
          initial={{ scale: 2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          +228 70 80 81 81
        </motion.p>

        <div className="mt-16 grid gap-12 border-t border-ember/30 pt-12 md:grid-cols-2 md:gap-0 md:border-t-0 md:pt-0">
          <div className="md:border-r md:border-ember/30 md:pr-12">
            <h2 className="font-display text-3xl font-light text-ivory md:text-4xl">
              Commander
            </h2>
            <div className="mt-8 space-y-4">
              {items.length === 0 ? (
                <p className="font-body text-sm text-muted-foreground">
                  Aucun article.{" "}
                  <Link to="/menu" className="text-ember transition-colors hover:text-ivory">
                    Voir le menu →
                  </Link>
                </p>
              ) : (
                items.map((i) => (
                  <div key={i.id} className="flex items-center justify-between gap-4 font-body text-sm text-ivory">
                    <span>
                      {i.name} ×{i.quantity}
                    </span>
                    <span className="font-display italic text-ember">
                      {i.price * i.quantity} FCFA
                    </span>
                  </div>
                ))
              )}
            </div>
            <div className="mt-8 space-y-3">
              <input
                className={field}
                placeholder="Prénom"
                value={orderName}
                onChange={(e) => setOrderName(e.target.value)}
              />
              <input
                className={field}
                placeholder="Heure souhaitée"
                value={orderTime}
                onChange={(e) => setOrderTime(e.target.value)}
              />
              <button
                type="button"
                onClick={sendOrder}
                className="w-full bg-ember py-3 font-body text-xs uppercase tracking-[0.1em] text-ink transition-colors duration-[180ms] hover:bg-ivory hover:text-ember"
              >
                Envoyer sur WhatsApp →
              </button>
            </div>
          </div>

          <div className="border-t border-ember/30 pt-12 md:border-t-0 md:pl-12 md:pt-0">
            <h2 className="font-display text-3xl font-light text-ivory md:text-4xl">
              Réserver une table
            </h2>
            <div className="mt-8 space-y-3">
              <input
                className={field}
                placeholder="Nom"
                value={resName}
                onChange={(e) => setResName(e.target.value)}
              />
              <input
                className={`${field} text-white`}
                type="date"
                value={resDate}
                onChange={(e) => setResDate(e.target.value)}
              />
              <input
                className={`${field} text-white`}
                type="time"
                value={resTime}
                onChange={(e) => setResTime(e.target.value)}
              />
              <select
                className={`${field} bg-ink text-ivory reservation-select`}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
              >
                {Array.from({ length: 12 }, (_, n) => n + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} couvert{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={sendReservation}
                className="w-full bg-ember py-3 font-body text-xs uppercase tracking-[0.1em] text-ink transition-colors duration-[180ms] hover:bg-ivory hover:text-ember"
              >
                Réserver via WhatsApp →
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
