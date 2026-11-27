import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Quote, X } from "lucide-react";
import { gallery, reviews } from "../data";
import { Eyebrow, Stars } from "./ui";

export function Reviews() {
  return (
    <section className="section section--ink2 reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="reviews__head" data-reveal>
          <div className="section-head__copy">
            <Eyebrow>Le recensioni · التقييمات</Eyebrow>
            <h2 className="section-title" id="reviews-title">
              حديثُ <em>الطاولات</em>.
            </h2>
          </div>
          <div className="rating-panel">
            <span className="rating-panel__score">
              4.9<span>/5</span>
            </span>
            <div>
              <Stars count={5} size={13} />
              <small>من ٢٤٠٠+ تقييم موثّق · Google &amp; TripAdvisor</small>
            </div>
          </div>
        </div>

        <div className="reviews__grid" data-reveal-group>
          {reviews.map((review) => (
            <article className="review" key={review.name} data-reveal-child>
              <Quote className="review__quote" size={24} strokeWidth={1.2} aria-hidden="true" />
              <Stars count={review.stars} size={12} />
              <p className="review__text" style={{ marginBlockStart: "0.7rem" }}>
                “{review.text}”
              </p>
              <div className="review__foot">
                <span className="avatar" aria-hidden="true">
                  {review.initials}
                </span>
                <div>
                  <strong>{review.name}</strong>
                  <small>{review.role}</small>
                </div>
                <span className="review__date">{review.date}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="press" data-reveal aria-label="ظهرنا في">
          <span>TIME OUT RIYADH</span>
          <span>THE CULINARY REVIEW</span>
          <span>GQ ITALIA</span>
          <span>SAVOR</span>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = () => setActive(null);
  const step = (dir: number) => {
    setActive((current) => {
      if (current === null) return current;
      return (current + dir + gallery.length) % gallery.length;
    });
  };

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("no-scroll");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
    };
  }, [active]);

  const current = active !== null ? gallery[active] : null;

  return (
    <section className="section gallery" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <div className="section-head__copy">
            <Eyebrow>L’atmosfera · الأجواء</Eyebrow>
            <h2 className="section-title" id="gallery-title">
              الضوء الخفيف،
              <br />
              و<em>حرارة</em> الفرن.
            </h2>
          </div>
          <p className="section-head__aside">
            التفاصيل هي ما يجعل العشاء ذكرى: شمعة، كأس، ورائحة ريحان. اضغط على أي
            صورة لتكبر التجربة.
          </p>
        </div>

        <div className="gallery__grid" data-reveal-group>
          {gallery.map((image, index) => (
            <button
              type="button"
              key={image.id}
              className={`gi ${image.cls}`}
              onClick={() => setActive(index)}
              data-reveal-child
              aria-label={`تكبير صورة: ${image.title}`}
            >
              <img src={image.img} alt={image.title} loading="lazy" decoding="async" />
              <span className="gi__body">
                <span>
                  <span className="gi__title">{image.title}</span>
                  <span className="gi__caption">{image.caption}</span>
                </span>
                <span className="gi__icon" aria-hidden="true">
                  <Expand size={14} strokeWidth={1.6} />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {active !== null && current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`معرض الصور — ${current.title}`}
          onClick={close}
        >
          <button type="button" className="icon-btn lightbox__close" onClick={close} aria-label="إغلاق المعرض">
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="icon-btn lightbox__nav lightbox__nav--prev"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="الصورة السابقة"
          >
            <ChevronRight size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>

          <figure className="lightbox__figure" onClick={(event) => event.stopPropagation()}>
            <img src={current.img} alt={current.title} />
            <figcaption className="lightbox__caption">
              <strong>{current.title}</strong>
              <span>
                {current.caption} · {active + 1} / {gallery.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            className="icon-btn lightbox__nav lightbox__nav--next"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="الصورة التالية"
          >
            <ChevronLeft size={18} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
