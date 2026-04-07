import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "@/contexts/CartContext";
import { buildOrderMessage, openWhatsApp } from "@/lib/whatsapp";

function BagIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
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

const field =
  "w-full border border-border bg-transparent p-3 font-body text-sm text-ivory placeholder:text-muted-foreground focus:border-ember focus:outline-none";

export function FloatingCart() {
  const {
    items,
    totalItems,
    isOpen,
    setIsOpen,
    updateQuantity,
    clearCart,
  } = useCart();
  const [firstName, setFirstName] = useState("");
  const [time, setTime] = useState("");

  const send = () => {
    if (!items.length) {
      toast.error("Panier vide");
      return;
    }
    if (!firstName.trim() || !time.trim()) {
      toast.error("Indiquez prénom et heure");
      return;
    }
    const msg = buildOrderMessage(
      items.map((i) => ({ name: i.name, quantity: i.quantity })),
      firstName.trim(),
      time.trim()
    );
    openWhatsApp(msg);
  };

  const showFab = totalItems > 0 && !isOpen;

  return (
    <>
      {showFab && (
        <button
          type="button"
          className="cart-pulse fixed bottom-6 right-6 z-[90] flex h-14 w-14 items-center justify-center bg-ember text-ink"
          onClick={() => setIsOpen(true)}
          aria-label="Ouvrir le panier"
        >
          <BagIcon />
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center bg-ivory px-1 font-body text-[10px] text-ink">
            {totalItems}
          </span>
        </button>
      )}

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              className="fixed inset-0 z-[120] bg-ink/50"
              aria-label="Fermer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.aside
              className="fixed bottom-0 right-0 top-0 z-[130] flex w-full max-w-md flex-col bg-sand p-6 shadow-none"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <h2 className="font-display text-2xl text-ivory">Votre commande</h2>
                <button
                  type="button"
                  className="font-body text-sm text-muted-foreground hover:text-ivory"
                  onClick={() => setIsOpen(false)}
                >
                  Fermer
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="border-b border-border/60 pb-4">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-lg text-ivory">{item.name}</p>
                      <p className="shrink-0 font-display text-sm italic text-ember">
                        {item.price * item.quantity} FCFA
                      </p>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        className="flex h-6 w-6 items-center justify-center border border-border text-ivory"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Diminuer"
                      >
                        −
                      </button>
                      <span className="min-w-[1.5rem] text-center font-body text-sm text-ivory">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="flex h-6 w-6 items-center justify-center border border-border text-ivory"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Augmenter"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3">
                <input
                  className={field}
                  placeholder="Prénom"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                <input
                  className={field}
                  placeholder="Heure souhaitée"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                />
                <button
                  type="button"
                  onClick={send}
                  className="w-full bg-ember py-3 font-body text-xs uppercase tracking-[0.1em] text-ink transition-colors duration-[180ms] hover:bg-ivory hover:text-ember"
                >
                  Envoyer sur WhatsApp →
                </button>
                <button
                  type="button"
                  className="w-full font-body text-sm text-muted-foreground hover:text-ivory"
                  onClick={() => clearCart()}
                >
                  Vider le panier
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
