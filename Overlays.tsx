import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  Flame,
  Loader2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import type { MenuItem, SizeId } from "../data";
import { scrollToSection } from "../../script";

/* ---------------- Preloader ---------------- */
export function Preloader() {
  return (
    <div className="preloader" data-preloader aria-hidden="true">
      <div className="pre-inner">
        <span className="pre-mark">
          <Flame size={26} strokeWidth={1.3} />
        </span>
        <span className="pre-brand-line" />
        <div className="pre-word">FORNO NERO</div>
        <p className="pre-sub">نُشعل فرن الحطب… لحظات قليلة</p>
        <div className="pre-progress">
          <span />
        </div>
      </div>
      <span className="pre-percent">000 %</span>
      <span className="pre-tag">Napoli · Est. 1962</span>
    </div>
  );
}

/* ---------------- Cart ---------------- */
export type CartEntry = {
  key: string;
  qty: number;
  size: SizeId;
  unit: number;
  total: number;
  item: MenuItem;
};

type CartDrawerProps = {
  open: boolean;
  entries: CartEntry[];
  total: number;
  onClose: () => void;
  onQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onOrderComplete: () => void;
  onToast: (message: string) => void;
};

export function CartDrawer({
  open,
  entries,
  total,
  onClose,
  onQty,
  onRemove,
  onOrderComplete,
  onToast,
}: CartDrawerProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [orderNumber, setOrderNumber] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => closeRef.current?.focus(), 380);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => setStatus("idle"), 350);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const checkout = () => {
    if (!entries.length || status === "sending") return;
    setStatus("sending");
    timer.current = window.setTimeout(() => {
      const number = "FN-" + String(Math.floor(1000 + Math.random() * 9000));
      setOrderNumber(number);
      setStatus("done");
      onOrderComplete();
      onToast("تم استلام طلبك — الفرن يعمل الآن");
    }, 1000);
  };

  const explore = () => {
    onClose();
    window.setTimeout(() => scrollToSection("menu"), 260);
  };

  return (
    <>
      <div
        className={`drawer-backdrop ${open ? "is-open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`cart-drawer ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="سلة الطلبات"
        aria-hidden={!open}
      >
        <div className="cart-drawer__head">
          <h3>
            <ShoppingBag size={19} strokeWidth={1.5} aria-hidden="true" />
            سلتك <span>{entries.reduce((sum, entry) => sum + entry.qty, 0)} ITEMS</span>
          </h3>
          <button
            ref={closeRef}
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="إغلاق السلة"
          >
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div className="cart-drawer__body">
          {status === "done" ? (
            <div className="cart-success" role="status" aria-live="polite">
              <span className="booking-success__icon">
                <Check size={26} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <span className="cart-success__num">{orderNumber}</span>
              <h4>الطلب في الفرن.</h4>
              <p>
                وصل طلبك إلى المطبخ، وتحضيره يبدأ الآن. سنُعلمك عند خروجه من النار
                خلال ٢٠–٣٠ دقيقة.
              </p>
              <button type="button" className="btn btn--outline btn--sm" onClick={onClose}>
                متابعة التجربة
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="cart-empty">
              <i aria-hidden="true">
                <Flame size={24} strokeWidth={1.3} />
              </i>
              <strong>سلتك فارغة… حتى الآن.</strong>
              <p>ابدأ بمارغريتا د.و.ب، واترك الباقي على الشيف.</p>
              <button type="button" className="btn btn--primary btn--sm" onClick={explore}>
                تصفّح القائمة
                <span className="btn__arrow" aria-hidden="true">
                  <ArrowLeft size={13} strokeWidth={1.6} />
                </span>
              </button>
            </div>
          ) : (
            entries.map((entry) => (
              <div className="cart-item" key={entry.key}>
                <div className="cart-item__img">
                  <img src={entry.item.img} alt={entry.item.name} loading="lazy" />
                </div>
                <div>
                  <h4>{entry.item.name}</h4>
                  <p className="cart-item__meta">{entry.item.italian}</p>
                  <span className="cart-item__size">
                    {entry.size === "32" ? "٣٢ سم" : "٢٦ سم"}
                  </span>
                  <div className="qty" role="group" aria-label={`كمية ${entry.item.name}`}>
                    <button
                      type="button"
                      onClick={() => onQty(entry.key, -1)}
                      aria-label="تقليل الكمية"
                    >
                      <Minus size={12} strokeWidth={1.8} aria-hidden="true" />
                    </button>
                    <span>{entry.qty}</span>
                    <button
                      type="button"
                      onClick={() => onQty(entry.key, 1)}
                      aria-label="زيادة الكمية"
                    >
                      <Plus size={12} strokeWidth={1.8} aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <div className="cart-item__side">
                  <span className="cart-item__price">{entry.total} ر.س</span>
                  <button
                    type="button"
                    className="cart-item__remove"
                    onClick={() => onRemove(entry.key)}
                    aria-label={`إزالة ${entry.item.name}`}
                  >
                    <Trash2 size={14} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {status !== "done" && entries.length > 0 && (
          <div className="cart-drawer__foot">
            <div className="cart-total">
              <span>المجموع (شامل الضريبة)</span>
              <strong>
                {total} <small>ر.س</small>
              </strong>
            </div>
            <p className="cart-drawer__note">
              سداد عند الاستلام · التوصيل خلال ٣٠–٤٠ دقيقة داخل الرياض
            </p>
            <button
              type="button"
              className="btn btn--primary btn--block"
              onClick={checkout}
              disabled={status === "sending"}
            >
              {status === "sending" ? (
                <>
                  جارٍ إرسال الطلب
                  <Loader2 size={15} className="spinner" aria-hidden="true" />
                </>
              ) : (
                <>
                  إتمام الطلب
                  <span className="btn__arrow" aria-hidden="true">
                    <ArrowLeft size={15} strokeWidth={1.6} />
                  </span>
                </>
              )}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

/* ---------------- Toasts ---------------- */
export type ToastItem = { id: number; message: string };

export function ToastStack({ toasts }: { toasts: ToastItem[] }) {
  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div className="toast" key={toast.id}>
          <i aria-hidden="true">
            <Check size={13} strokeWidth={2} />
          </i>
          {toast.message}
        </div>
      ))}
    </div>
  );
}
