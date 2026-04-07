import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type Phase = "wait" | "slash" | "split" | "logo" | "exit";

const easeMain = [0.76, 0, 0.24, 1] as const;

interface LoadingScreenProps {
  onComplete: () => void;
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [phase, setPhase] = useState<Phase>("wait");
  const [mounted, setMounted] = useState(true);
  const finished = useRef(false);

  useEffect(() => {
    const t: number[] = [];
    const done = () => {
      if (finished.current) return;
      finished.current = true;
      setMounted(false);
      onComplete();
    };
    t.push(window.setTimeout(() => setPhase("slash"), 300));
    t.push(window.setTimeout(() => setPhase("split"), 300 + 800));
    t.push(window.setTimeout(() => setPhase("logo"), 300 + 800 + 400));
    t.push(window.setTimeout(() => setPhase("exit"), 300 + 800 + 400 + 700));
    t.push(window.setTimeout(done, 300 + 800 + 400 + 700 + 500));
    return () => t.forEach(clearTimeout);
  }, [onComplete]);

  const showHalves = phase === "slash" || phase === "split" || phase === "logo" || phase === "exit";
  const halvesSplit = phase === "split" || phase === "logo" || phase === "exit";
  const showLine =
    phase === "slash" || phase === "split" || phase === "logo" || phase === "exit";
  const showLogo = phase === "logo" || phase === "exit";

  return (
    <AnimatePresence>
      {mounted && (
        <motion.div
          className="fixed inset-0 z-[9999] overflow-hidden bg-ink"
          initial={{ x: 0 }}
          animate={{ x: phase === "exit" ? "-100%" : 0 }}
          transition={{ duration: 0.5, ease: easeMain }}
        >
          {showHalves && (
            <>
              <motion.div
                className="absolute left-0 top-0 z-20 h-1/2 w-full bg-ink"
                initial={{ y: 0 }}
                animate={{ y: halvesSplit ? "-100%" : 0 }}
                transition={{ duration: 0.4, ease: easeMain }}
              />
              <motion.div
                className="absolute bottom-0 left-0 z-20 h-1/2 w-full bg-ink"
                initial={{ y: 0 }}
                animate={{ y: halvesSplit ? "100%" : 0 }}
                transition={{ duration: 0.4, ease: easeMain }}
              />
            </>
          )}

          {showLine && (
            <motion.div
              className="pointer-events-none absolute left-0 top-1/2 z-30 h-[2px] w-full -translate-y-1/2 bg-ember"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: phase === "slash" ? 0.8 : 0,
                ease: easeMain,
              }}
              style={{ transformOrigin: "left center" }}
            />
          )}

          {showLogo && (
            <motion.p
              className="pointer-events-none absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2 font-display text-6xl font-light text-ivory md:text-8xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              KEEDY&apos;S
            </motion.p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
