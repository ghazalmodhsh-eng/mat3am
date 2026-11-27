import { useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, Menu as MenuIcon, Phone, ShoppingBag, X } from "lucide-react";
import { contact, navLinks } from "../data";
import { Brand } from "./ui";

type HeaderProps = {
  cartCount: number;
  onCartOpen: () => void;
};

export default function Header({ cartCount, onCartOpen }: HeaderProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="container">
          <a href="#home" aria-label="فورنو نيرو — الصفحة الرئيسية" className="brand-link">
            <Brand />
          </a>

          <nav className="nav" aria-label="التنقل الرئيسي">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn cart-btn"
              onClick={onCartOpen}
              aria-label={cartCount > 0 ? `سلة الطلبات، ${cartCount} عنصر` : "سلة الطلبات فارغة"}
            >
              <ShoppingBag size={18} strokeWidth={1.5} aria-hidden="true" />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>

            <a href="#book" className="btn btn--primary btn--sm" data-magnetic>
              <span className="btn__label">احجز طاولتك</span>
              <span className="btn__arrow" aria-hidden="true">
                <CalendarDays size={14} strokeWidth={1.6} />
              </span>
            </a>

            <button
              type="button"
              className="icon-btn burger"
              onClick={() => setOpen(true)}
              aria-label="فتح قائمة التنقل"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              <MenuIcon size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="mobile-menu" id="mobile-navigation" role="dialog" aria-modal="true" aria-label="قائمة التنقل">
          <div className="mobile-menu__top">
            <Brand />
            <button
              type="button"
              className="icon-btn"
              onClick={() => setOpen(false)}
              aria-label="إغلاق القائمة"
            >
              <X size={20} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-menu__nav" aria-label="التنقل في الجوال">
            {navLinks.map((link, i) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
                <span>{String(i + 1).padStart(2, "0")}</span>
              </a>
            ))}
          </nav>

          <div className="mobile-menu__foot">
            <div className="mobile-menu__meta">
              <a href={contact.phoneHref} className="link-underline">
                <Phone size={14} aria-hidden="true" />
                <span dir="ltr">{contact.phone}</span>
              </a>
              <span>يومياً · ١:٠٠ ظهراً — ١:٠٠ صباحاً</span>
            </div>
            <a href="#book" className="btn btn--primary" onClick={() => setOpen(false)}>
              احجز طاولتك الآن
              <span className="btn__arrow" aria-hidden="true">
                <ArrowLeft size={15} strokeWidth={1.6} />
              </span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
