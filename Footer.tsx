import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpLeft,
  AtSign,
  Camera,
  Mail,
  MapPin,
  MessageCircle,
  Music2,
  Phone,
  Send,
} from "lucide-react";
import { contact, hours, navLinks } from "../data";
import { Brand, Eyebrow } from "./ui";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const subscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setMessage("أدخل بريداً صحيحاً من فضلك.");
      return;
    }
    setMessage("أهلاً بك في عائلة فورنو نيرو — تفقّد بريدك.");
    setEmail("");
  };

  return (
    <>
      <div className="footer-cta">
        <span className="footer-cta__ghost" aria-hidden="true">
          GRAZIE
        </span>
        <div className="container footer-cta__inner">
          <div>
            <Eyebrow className="footer-cta__eyebrow">La tua tavola · طاولتك</Eyebrow>
            <h2>
              طاولتُك… <em style={{ color: "var(--ember-deep)" }}>تنتظرُك</em>.
            </h2>
            <p>
              نارٌ مشتعلة منذ ١٩٦٢، وكوبٌ من الأجليانيكو بانتظارك. احجز الآن، أو
              اتصل بنا واترك الباقي علينا.
            </p>
          </div>
          <div className="footer-cta__actions">
            <a href="#book" className="btn btn--dark" data-magnetic>
              احجز طاولتك
              <span className="btn__arrow" aria-hidden="true">
                <ArrowLeft size={15} strokeWidth={1.6} />
              </span>
            </a>
            <a href={contact.phoneHref} className="btn btn--outline" data-magnetic>
              <Phone size={14} strokeWidth={1.6} aria-hidden="true" />
              اتصل بنا
            </a>
          </div>
        </div>
      </div>

      <footer className="site-footer" id="contact">
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <Brand />
              <p>
                بيتزا نابوليتانية أصيلة على نار حطب البلوط. من نابولي إلى الرياض،
                بنفس الصبر ونفس الوصفة.
              </p>
              <div className="footer__socials">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="إنستغرام فورنو نيرو">
                  <Camera size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="فيسبوك فورنو نيرو">
                  <MessageCircle size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noreferrer" aria-label="تيك توك فورنو نيرو">
                  <Music2 size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a href={`mailto:${contact.email}`} aria-label="راسلنا عبر البريد">
                  <AtSign size={15} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="footer__col">
              <h5>Esplora</h5>
              <nav className="footer__links" aria-label="روابط الموقع">
                {navLinks.map((link) => (
                  <a href={link.href} key={link.href}>
                    {link.label}
                  </a>
                ))}
                <a href="#reviews">التقييمات</a>
              </nav>
            </div>

            <div className="footer__col">
              <h5>Orari</h5>
              <div className="footer__hours">
                {hours.map((entry) => (
                  <div key={entry.day}>
                    <b>{entry.day}</b>
                    {entry.time}
                  </div>
                ))}
                <div style={{ color: "var(--gold)", fontSize: "0.7rem" }}>
                  آخر طلب: قبل الإغلاق بـ ٣٠ دقيقة
                </div>
              </div>
            </div>

            <div className="footer__col">
              <h5>Contatti</h5>
              <div className="footer__contact">
                <span style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <MapPin size={14} strokeWidth={1.5} aria-hidden="true" style={{ flex: "none", marginTop: 3, color: "var(--gold)" }} />
                  {contact.address}
                </span>
                <a href={contact.phoneHref} dir="ltr" style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <Phone size={14} strokeWidth={1.5} aria-hidden="true" style={{ color: "var(--gold)" }} />
                  {contact.phone}
                </a>
                <a href={`mailto:${contact.email}`} dir="ltr" style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <Mail size={14} strokeWidth={1.5} aria-hidden="true" style={{ color: "var(--gold)" }} />
                  {contact.email}
                </a>
              </div>

              <form className="newsletter" onSubmit={subscribe}>
                <label htmlFor="newsletter-email">رسائل الفرن، مرة في الشهر</label>
                <div className="newsletter__row">
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="بريدك الإلكتروني"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setMessage("");
                    }}
                    aria-describedby="newsletter-msg"
                  />
                  <button type="submit" aria-label="اشترك في النشرة البريدية">
                    <Send size={14} strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
                <p className="newsletter__msg" id="newsletter-msg" aria-live="polite">
                  {message}
                </p>
              </form>
            </div>
          </div>

          <div className="footer__bottom">
            <span>© ٢٠٢٦ فورنو نيرو. جميع الحقوق محفوظة — الرياض، المملكة العربية السعودية.</span>
            <span className="pay">
              VISA · MASTERCARD · MADA · APPLE PAY
            </span>
            <a href="#home" className="link-underline" style={{ fontSize: ".68rem" }}>
              إلى الأعلى
              <ArrowUpLeft size={12} aria-hidden="true" />
            </a>
          </div>

          <div className="footer__wordmark" aria-hidden="true">
            FORNO NERO
          </div>
        </div>
      </footer>
    </>
  );
}
