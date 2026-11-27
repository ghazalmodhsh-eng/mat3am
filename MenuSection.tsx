import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Flame, Info, Leaf, Plus, ShoppingBag, Wheat } from "lucide-react";
import {
  categories,
  extraFor,
  images,
  menu,
  sizeOptions,
  type Category,
  type MenuItem,
  type SizeId,
} from "../data";
import { animateMenuDetails, animateMenuImage } from "../../script";
import { Eyebrow } from "./ui";

type MenuSectionProps = {
  onAdd: (item: MenuItem, size: SizeId) => void;
};

export default function MenuSection({ onAdd }: MenuSectionProps) {
  const [category, setCategory] = useState<Category>("signature");
  const [selected, setSelected] = useState<MenuItem>(menu[0]);
  const [size, setSize] = useState<SizeId>("26");
  const imgRef = useRef<HTMLImageElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  const visible = menu.filter((item) => item.category === category);

  useEffect(() => {
    animateMenuImage(imgRef.current);
    animateMenuDetails(detailsRef.current);
  }, [selected]);

  const handleCategory = (next: Category) => {
    setCategory(next);
    const first = menu.find((item) => item.category === next);
    if (first) {
      setSelected(first);
      setSize("26");
    }
  };

  const handleSelect = (item: MenuItem) => {
    setSelected(item);
    setSize("26");
  };

  const unitPrice = selected.price + extraFor(size);

  return (
    <section className="section menu" id="menu" aria-labelledby="menu-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <div className="section-head__copy">
            <Eyebrow>La Carta · القائمة</Eyebrow>
            <h2 className="section-title" id="menu-title" data-split>
              <span className="split-line">
                <span>
                  قائمةٌ تُكتب <em>بالنار</em>.
                </span>
              </span>
            </h2>
          </div>

          <div className="tabs" role="tablist" aria-label="أقسام قائمة البيتزا">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                id={`tab-${cat.id}`}
                aria-selected={category === cat.id}
                aria-controls="menu-panel"
                className={`tab ${category === cat.id ? "is-active" : ""}`}
                onClick={() => handleCategory(cat.id)}
              >
                {cat.label}
                <small>{cat.note}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="menu__layout">
          <div className="menu__showcase" data-reveal>
            <article className="showcase" aria-live="polite">
              <figure className="showcase__figure">
                <img
                  ref={imgRef}
                  src={selected.img}
                  alt={`${selected.name} — ${selected.desc}`}
                  loading="lazy"
                  decoding="async"
                />
                {selected.badge && <span className="showcase__badge">{selected.badge}</span>}
                {selected.heat && (
                  <span className="showcase__heat">
                    <Flame size={12} strokeWidth={1.8} aria-hidden="true" /> حارة
                  </span>
                )}
                <div className="showcase__priceTag">
                  {unitPrice}
                  <small>ر.س</small>
                </div>
              </figure>

              <div
                className="showcase__body"
                ref={detailsRef}
                id="menu-panel"
                role="tabpanel"
                aria-labelledby={`tab-${category}`}
              >
                <div className="showcase__names">
                  <h3 data-detail>{selected.name}</h3>
                  <span className="showcase__italian" data-detail>
                    {selected.italian}
                  </span>
                </div>
                <p className="showcase__desc" data-detail>
                  {selected.longDesc}
                </p>
                <div className="showcase__tags" data-detail>
                  {selected.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag === "نباتي" ? <Leaf size={10} aria-hidden="true" /> : null}
                      {tag}
                    </span>
                  ))}
                  <span className="tag">عجين ٤٨ ساعة</span>
                </div>

                <div className="showcase__buy" data-detail>
                  <div className="sizes" role="group" aria-label="اختيار حجم البيتزا">
                    {sizeOptions.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        className={`size ${size === option.id ? "is-active" : ""}`}
                        aria-pressed={size === option.id}
                        onClick={() => setSize(option.id)}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => onAdd(selected, size)}
                    data-magnetic
                  >
                    أضف إلى السلة
                    <span className="btn__arrow" aria-hidden="true">
                      <ShoppingBag size={14} strokeWidth={1.6} />
                    </span>
                  </button>
                </div>
                <p className="showcase__note">
                  <Info size={12} strokeWidth={1.6} aria-hidden="true" />
                  تُخبز عند الطلب · من ١٢ إلى ١٥ دقيقة · الأطراف محروقة كما يجب
                </p>
              </div>
            </article>
          </div>

          <div className="menu__list" role="group" aria-label="اختر بيتزاك">
            {visible.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className={`menu__row ${selected.id === item.id ? "is-active" : ""}`}
                onClick={() => handleSelect(item)}
                aria-pressed={selected.id === item.id}
                aria-label={`اعرض ${item.name} — ${item.price} ريال`}
              >
                <span className="menu__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="menu__names">
                  <span className="menu__name-ar">
                    {item.name}
                    {item.heat && (
                      <Flame
                        size={12}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        style={{ display: "inline", marginInlineStart: 6, color: "var(--ember-light)" }}
                      />
                    )}
                  </span>
                  <span className="menu__name-it">{item.italian}</span>
                  <span className="menu__desc">{item.desc}</span>
                </span>
                <span className="menu__price">
                  {item.price}
                  <small>ر.س</small>
                </span>
                <span className="menu__plus" aria-hidden="true">
                  <Plus size={15} strokeWidth={1.6} />
                </span>
              </button>
            ))}

            <div className="menu__chefNote" data-reveal>
              <span className="menu__chefIcon" aria-hidden="true">
                <Flame size={17} strokeWidth={1.5} />
              </span>
              <div>
                <small>ملاحظة من المطبخ</small>
                <p>
                  «العجينُ لا يُستعجل. نتركه ٤٨ ساعة ليصير خفيفاً كنَفَسٍ،
                  ثم نسلّمه للنار ٩٠ ثانية فقط.»
                </p>
              </div>
              <span className="menu__chefSig">— ماتيو روسي</span>
            </div>
          </div>
        </div>

        <div className="menu__foot" data-reveal>
          <p>
            <Wheat size={15} strokeWidth={1.5} aria-hidden="true" />
            جميع العجائن تُخمّر ٤٨ ساعة · خيارات خالية من الغلوتين متوفرة عند الطلب
          </p>
          <a href="#book" className="link-underline">
            احجز طاولة لتجربة القائمة كاملة
            <ArrowLeft size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function FireMoment() {
  return (
    <section className="fire" id="fire" data-parallax-wrap aria-labelledby="fire-title">
      <div className="fire__bg" data-parallax="8" aria-hidden="true">
        <img
          src={images.ovenFire}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="container fire__content">
        <Eyebrow center>Il fuoco · الفرن</Eyebrow>
        <blockquote className="fire__quote" data-split id="fire-title">
          <span className="split-line">
            <span>النارُ لا تُطهو الطعام…</span>
          </span>
          <span className="split-line">
            <span>
              بل <em>تروي قصته</em>.
            </span>
          </span>
        </blockquote>
        <p className="fire__by" data-reveal>
          ماتيو روسي — الشيف التنفيذي
        </p>

        <div className="fire__stats" data-reveal-group>
          <div className="fire__stat" data-reveal-child>
            <b>
              <span data-count={480}>480</span>°
            </b>
            <small>حرارة الفرن</small>
          </div>
          <div className="fire__stat" data-reveal-child>
            <b>
              <span data-count={90}>90</span>
              <span>ث</span>
            </b>
            <small>زمن الخبز</small>
          </div>
          <div className="fire__stat" data-reveal-child>
            <b>
              <span data-count={100}>100</span>%
            </b>
            <small>حطب بلوط</small>
          </div>
        </div>
      </div>
    </section>
  );
}
