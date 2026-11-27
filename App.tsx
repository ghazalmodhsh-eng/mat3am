import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowUp } from "lucide-react";
import Header from "./components/Header";
import { Hero, Marquee } from "./components/Hero";
import Story from "./components/Story";
import MenuSection, { FireMoment } from "./components/MenuSection";
import Booking from "./components/Booking";
import { Gallery, Reviews } from "./components/Social";
import Footer from "./components/Footer";
import {
  CartDrawer,
  Preloader,
  ToastStack,
  type CartEntry,
  type ToastItem,
} from "./components/Overlays";
import { extraFor, menu, type MenuItem, type SizeId } from "./data";
import { initSite, pulseCartBadge } from "../script";

type CartLine = {
  id: string;
  size: SizeId;
  qty: number;
};

const STORAGE_KEY = "forno-nero-cart-v1";

function readCart(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (line) =>
          line &&
          typeof line.id === "string" &&
          menu.some((item) => item.id === line.id) &&
          (line.size === "26" || line.size === "32") &&
          Number.isInteger(line.qty) &&
          line.qty > 0 &&
          line.qty < 20
      )
      .map((line) => ({ id: line.id, size: line.size, qty: line.qty }));
  } catch {
    return [];
  }
}

export default function App() {
  const [lines, setLines] = useState<CartLine[]>(readCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [showTop, setShowTop] = useState(false);

  /* motion */
  useEffect(() => {
    const cleanup = initSite();
    return () => cleanup();
  }, []);

  /* cart persistence */
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* storage may be unavailable */
    }
  }, [lines]);

  /* drawer behaviour */
  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [cartOpen]);

  /* back to top visibility */
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const addToast = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (item: MenuItem, size: SizeId) => {
      setLines((prev) => {
        const existing = prev.find((line) => line.id === item.id && line.size === size);
        if (existing) {
          return prev.map((line) =>
            line.id === item.id && line.size === size
              ? { ...line, qty: Math.min(line.qty + 1, 12) }
              : line
          );
        }
        return [...prev, { id: item.id, size, qty: 1 }];
      });
      addToast(`${item.name} أُضيفت إلى السلة`);
      window.requestAnimationFrame(() => pulseCartBadge());
    },
    [addToast]
  );

  const updateQty = useCallback((key: string, delta: number) => {
    setLines((prev) =>
      prev.flatMap((line) => {
        if (`${line.id}-${line.size}` !== key) return [line];
        const nextQty = line.qty + delta;
        return nextQty <= 0 ? [] : [{ ...line, qty: Math.min(nextQty, 12) }];
      })
    );
  }, []);

  const removeLine = useCallback((key: string) => {
    setLines((prev) => prev.filter((line) => `${line.id}-${line.size}` !== key));
  }, []);

  const entries = useMemo<CartEntry[]>(
    () =>
      lines.flatMap((line) => {
        const item = menu.find((candidate) => candidate.id === line.id);
        if (!item) return [];
        const unit = item.price + extraFor(line.size);
        return [
          {
            key: `${line.id}-${line.size}`,
            qty: line.qty,
            size: line.size,
            unit,
            total: unit * line.qty,
            item,
          },
        ];
      }),
    [lines]
  );

  const cartCount = lines.reduce((sum, line) => sum + line.qty, 0);
  const total = entries.reduce((sum, entry) => sum + entry.total, 0);

  const openCart = () => setCartOpen(true);

  return (
    <>
      <Preloader />
      <a href="#menu" className="skip-link">
        تجاوز إلى القائمة
      </a>
      <div className="grain" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-dot" data-cursor-dot aria-hidden="true" />
      <div className="cursor-ring" data-cursor-ring aria-hidden="true" />

      <Header cartCount={cartCount} onCartOpen={openCart} />

      <main>
        <Hero />
        <Marquee />
        <Story />
        <MenuSection onAdd={addToCart} />
        <FireMoment />
        <Booking />
        <Reviews />
        <Gallery />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        entries={entries}
        total={total}
        onClose={() => setCartOpen(false)}
        onQty={updateQty}
        onRemove={removeLine}
        onOrderComplete={() => setLines([])}
        onToast={addToast}
      />
      <ToastStack toasts={toasts} />

      <button
        type="button"
        className={`to-top ${showTop ? "is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="العودة إلى أعلى الصفحة"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={17} strokeWidth={1.6} aria-hidden="true" />
      </button>
    </>
  );
}
