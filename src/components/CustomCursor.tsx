import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "view" | "square";

function resolveMode(target: Element | null): CursorMode {
  if (!target || !(target instanceof Element)) return "default";
  let n: Element | null = target;
  while (n) {
    if (n instanceof HTMLImageElement) return "view";
    if (n.getAttribute("data-cursor") === "view") return "view";
    n = n.parentElement;
  }
  n = target;
  while (n) {
    if (
      n instanceof HTMLButtonElement ||
      n instanceof HTMLAnchorElement ||
      n.closest("button") ||
      n.closest("a")
    ) {
      return "square";
    }
    n = n.parentElement;
  }
  return "default";
}

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const tgt = useRef({ x: 0, y: 0 });
  const raf = useRef<number>(0);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("ontouchstart" in window) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = rootRef.current;
    if (!el) return;

    const tick = () => {
      pos.current.x += (tgt.current.x - pos.current.x) * 0.15;
      pos.current.y += (tgt.current.y - pos.current.y) * 0.15;
      el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) translate(-50%, -50%)`;
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    const onMove = (e: MouseEvent) => {
      tgt.current = { x: e.clientX, y: e.clientY };
      const under = document.elementFromPoint(e.clientX, e.clientY);
      setMode(resolveMode(under));
    };

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = mode === "view" ? 60 : 24;
  const borderRadius = mode === "square" ? 0 : 9999;

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed left-0 top-0 z-[50000] duration-200 ease-out"
      style={{
        width: size,
        height: size,
        borderRadius,
        background:
          mode === "view"
            ? "hsl(22 82% 50% / 0.55)"
            : "hsl(22 82% 50% / 0.45)",
        boxShadow: "0 0 0 1px hsl(39 47% 90% / 0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transitionProperty: "width, height, border-radius, background",
        transitionDuration: "200ms",
      }}
    >
      {mode === "view" && (
        <span className="pointer-events-none font-body text-[10px] font-medium tracking-wider text-ivory drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
          VOIR
        </span>
      )}
    </div>
  );
}
