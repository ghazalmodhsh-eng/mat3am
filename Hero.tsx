import { ArrowLeft, CalendarDays, Flame, Leaf, MapPin, Wheat } from "lucide-react";
import { heroStats, images, marqueeWords } from "../data";
import { OrbitText, Stars } from "./ui";

export function Hero() {
  return (
    <section className="hero" id="home" data-hero aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__ghost" aria-hidden="true">
          FORNO
        </div>

        <div className="hero__grid">
          <div className="hero__copy">
            <div className="hero__kicker" data-hero-fade>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <MapPin size={13} strokeWidth={1.6} aria-hidden="true" />
                الرياض · حي الياسمين
              </span>
              <b>NAPOLI · EST. 1962</b>
            </div>

            <h1 className="hero__title" id="hero-title">
              <span className="split-line">
                <span data-hero-line>
                  من قلبِ <em>النار</em>
                </span>
              </span>
              <span className="split-line line-2">
                <span data-hero-line>تُولدُ النكهة</span>
              </span>
            </h1>

            <p className="hero__sub" data-hero-fade>
              عجينٌ ينام <strong>٤٨ ساعة</strong>، طماطم سان مارزانو، وموزاريلا بوفالو
              تُذاب في فرننا الحجري على حرارة <strong>٤٨٠°</strong>. هذه ليست بيتزا…
              هذه إيطاليا على طبقك.
            </p>

            <div className="hero__actions" data-hero-fade>
              <a href="#menu" className="btn btn--primary" data-magnetic>
                اكتشف القائمة
                <span className="btn__arrow" aria-hidden="true">
                  <ArrowLeft size={15} strokeWidth={1.6} />
                </span>
              </a>
              <a href="#book" className="btn btn--outline" data-magnetic>
                احجز طاولتك
                <span className="btn__arrow" aria-hidden="true">
                  <CalendarDays size={15} strokeWidth={1.6} />
                </span>
              </a>
            </div>

            <div className="hero__meta" data-hero-fade>
              <div className="hero__stat">
                <div className="hero__stars">
                  <Stars count={5} size={11} />
                </div>
                <strong>{heroStats[0].value}</strong>
                <small>{heroStats[0].label}</small>
              </div>
              <span className="hero__divider" aria-hidden="true" />
              <div className="hero__stat">
                <strong>
                  {heroStats[1].value}
                  <span>{heroStats[1].suffix}</span>
                </strong>
                <small>{heroStats[1].label}</small>
              </div>
              <span className="hero__divider" aria-hidden="true" />
              <div className="hero__stat">
                <strong>
                  {heroStats[2].value}
                  <span>{heroStats[2].suffix}</span>
                </strong>
                <small>{heroStats[2].label}</small>
              </div>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__plate-wrap">
              <span className="hero__ring" aria-hidden="true" />
              <span className="hero__ring-dot" aria-hidden="true" />

              <div className="hero__plate">
                <img
                  src={images.heroPizza}
                  alt="بيتزا مارغريتا نابوليتانية طازجة على قاعدة خشبية داكنة"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>

              <OrbitText id="hero-orbit-path" className="hero__orbit" />

              <div className="hero__badge" aria-hidden="true">
                <span>
                  WOOD
                  <b>FIRED</b>
                  NAPOLI
                </span>
              </div>

              <div className="hero__tag hero__tag--a">
                <i aria-hidden="true">
                  <Flame size={13} strokeWidth={1.7} />
                </i>
                فرن حجري ٤٨٠°
              </div>
              <div className="hero__tag hero__tag--b">
                <i aria-hidden="true">
                  <Wheat size={13} strokeWidth={1.7} />
                </i>
                عجين ٤٨ ساعة
              </div>
              <div className="hero__tag hero__tag--c">
                <i aria-hidden="true">
                  <Leaf size={13} strokeWidth={1.7} />
                </i>
                موزاريلا بوفالو
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        SCROLL
        <i />
      </div>
    </section>
  );
}

export function Marquee() {
  const group = (key: string) => (
    <div className="marquee__group" key={key} aria-hidden={key === "b" ? "true" : undefined}>
      {marqueeWords.map((word) => (
        <span className="marquee__item" key={`${key}-${word}`}>
          {word}
          <Flame size={14} strokeWidth={1.6} aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee" data-marquee data-speed="34" aria-label="مميزات فورنو نيرو">
      <div className="marquee__track">
        {group("a")}
        {group("b")}
      </div>
    </div>
  );
}
