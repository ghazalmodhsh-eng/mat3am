import { useRef, useState } from "react";
import {
  CalendarCheck,
  Check,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { contact, hours } from "../data";
import { Eyebrow } from "./ui";

type FormState = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
};

const TIMES = [
  { value: "13:00", label: "١:٠٠ ظهراً" },
  { value: "14:30", label: "٢:٣٠ ظهراً" },
  { value: "16:00", label: "٤:٠٠ مساءً" },
  { value: "18:00", label: "٦:٠٠ مساءً" },
  { value: "19:30", label: "٧:٣٠ مساءً" },
  { value: "21:00", label: "٩:٠٠ مساءً" },
  { value: "22:30", label: "١٠:٣٠ مساءً" },
];

const GUESTS = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "أكثر من ٨"];

const todayISO = () => new Date().toISOString().slice(0, 10);

export default function Booking() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    date: todayISO(),
    time: "19:30",
    guests: "٢",
    notes: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const timer = useRef<number | null>(null);

  const setField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 3) next.name = "اكتب الاسم الكامل (٣ أحرف على الأقل)";
    if (!/^[+0-9\s-]{9,16}$/.test(form.phone.trim()))
      next.phone = "رقم جوال غير صحيح — مثال: 0551234567";
    if (!form.date) next.date = "اختر تاريخ الزيارة";
    else if (form.date < todayISO()) next.date = "لا يمكن الحجز في تاريخ ماضٍ";
    if (!form.time) next.time = "اختر وقت الوصول";
    if (!form.guests) next.guests = "حدّد عدد الضيوف";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    timer.current = window.setTimeout(() => setStatus("success"), 1100);
  };

  const prettyDate = (iso: string) => {
    const date = new Date(iso + "T12:00:00");
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString("ar-EG", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  const timeLabel = TIMES.find((t) => t.value === form.time)?.label ?? form.time;

  return (
    <section className="section book" id="book" aria-labelledby="book-title">
      <span className="book__glow" aria-hidden="true" />
      <span className="book__arc" aria-hidden="true" />

      <div className="container book__grid">
        <div className="book__intro" data-reveal>
          <Eyebrow>Prenotazione · الحجز</Eyebrow>
          <h2 className="section-title" id="book-title">
            طاولتُك على حافة
            <br />
            <em>النار</em>.
          </h2>
          <p className="lead" style={{ marginBlockStart: "1rem", maxInlineSize: "26rem" }}>
            نستقبل عدداً محدوداً من الطاولات كل ليلة، لتبقى كل بيتزا في مركز
            الاهتمام. احجز مقعدك، ودع الحطب يتولى الباقي.
          </p>

          <div className="book__info">
            <div className="book__infoRow">
              <i aria-hidden="true">
                <MapPin size={16} strokeWidth={1.5} />
              </i>
              <div>
                <small>العنوان</small>
                <p>{contact.address}</p>
              </div>
            </div>
            <div className="book__infoRow">
              <i aria-hidden="true">
                <Clock size={16} strokeWidth={1.5} />
              </i>
              <div>
                <small>ساعات العمل</small>
                {hours.map((entry) => (
                  <p key={entry.day}>
                    {entry.day} — <span style={{ color: "var(--cream-dim)" }}>{entry.time}</span>
                  </p>
                ))}
              </div>
            </div>
            <div className="book__infoRow">
              <i aria-hidden="true">
                <Phone size={16} strokeWidth={1.5} />
              </i>
              <div>
                <small>للحجز والاستفسار</small>
                <a href={contact.phoneHref} dir="ltr">
                  {contact.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="booking-card" data-reveal data-reveal-delay="0.12">
          {status === "success" ? (
            <div className="booking-success" role="status" aria-live="polite">
              <span className="booking-success__icon">
                <Check size={28} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h4>تم تثبيت طاولتك، {form.name.split(" ")[0]}.</h4>
              <p>
                وصلنا حجزك بنجاح. سنرسل رسالة تأكيد على جوالك خلال دقائق،
                وطاولتك محفوظة باسمك عند الوصول.
              </p>
              <div className="booking-success__meta">
                <span>{prettyDate(form.date)}</span>
                <span>{timeLabel}</span>
                <span>{form.guests} ضيوف</span>
              </div>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => setStatus("idle")}
              >
                حجز طاولة أخرى
              </button>
            </div>
          ) : (
            <>
              <div className="booking-card__head">
                <h3>احجز طاولتك</h3>
                <span>
                  <Sparkles size={11} aria-hidden="true" />
                  تأكيد فوري
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="form-grid">
                  <div className={`field ${errors.name ? "is-error" : ""}`}>
                    <label htmlFor="res-name">
                      الاسم الكامل <b>*</b>
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      autoComplete="name"
                      placeholder="مثال: نورة القحطاني"
                      value={form.name}
                      onChange={(e) => setField("name", e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "res-name-error" : undefined}
                    />
                    {errors.name && (
                      <span className="field__error" id="res-name-error">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className={`field ${errors.phone ? "is-error" : ""}`}>
                    <label htmlFor="res-phone">
                      رقم الجوال <b>*</b>
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="05X XXX XXXX"
                      dir="ltr"
                      style={{ textAlign: "right" }}
                      value={form.phone}
                      onChange={(e) => setField("phone", e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "res-phone-error" : undefined}
                    />
                    {errors.phone && (
                      <span className="field__error" id="res-phone-error">
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div className={`field ${errors.date ? "is-error" : ""}`}>
                    <label htmlFor="res-date">
                      التاريخ <b>*</b>
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={todayISO()}
                      value={form.date}
                      onChange={(e) => setField("date", e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? "res-date-error" : undefined}
                    />
                    {errors.date && (
                      <span className="field__error" id="res-date-error">
                        {errors.date}
                      </span>
                    )}
                  </div>

                  <div className={`field ${errors.time ? "is-error" : ""}`}>
                    <label htmlFor="res-time">
                      وقت الوصول <b>*</b>
                    </label>
                    <select
                      id="res-time"
                      value={form.time}
                      onChange={(e) => setField("time", e.target.value)}
                    >
                      {TIMES.map((time) => (
                        <option value={time.value} key={time.value}>
                          {time.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={`field ${errors.guests ? "is-error" : ""}`}>
                    <label htmlFor="res-guests">
                      عدد الضيوف <b>*</b>
                    </label>
                    <select
                      id="res-guests"
                      value={form.guests}
                      onChange={(e) => setField("guests", e.target.value)}
                    >
                      {GUESTS.map((guest) => (
                        <option value={guest} key={guest}>
                          {guest}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="res-occasion">المناسبة (اختياري)</label>
                    <select id="res-occasion" defaultValue="">
                      <option value="">عشاء عادي</option>
                      <option value="birthday">عيد ميلاد</option>
                      <option value="anniversary">ذكرى سنوية</option>
                      <option value="business">عمل</option>
                    </select>
                  </div>

                  <div className="field field--full">
                    <label htmlFor="res-notes">ملاحظات أو حساسية غذائية</label>
                    <textarea
                      id="res-notes"
                      placeholder="أخبرنا بما يجعل زيارتك مثالية…"
                      value={form.notes}
                      onChange={(e) => setField("notes", e.target.value)}
                      maxLength={300}
                    />
                  </div>
                </div>

                <div className="booking-card__submit">
                  <button
                    type="submit"
                    className="btn btn--primary"
                    disabled={status === "sending"}
                    data-magnetic
                  >
                    {status === "sending" ? (
                      <>
                        جارٍ التثبيت…
                        <span className="btn__arrow" aria-hidden="true">
                          <Loader2 size={14} className="spinner" />
                        </span>
                      </>
                    ) : (
                      <>
                        ثبّت الحجز
                        <span className="btn__arrow" aria-hidden="true">
                          <CalendarCheck size={14} strokeWidth={1.6} />
                        </span>
                      </>
                    )}
                  </button>
                  <small>
                    <ShieldCheck
                      size={11}
                      aria-hidden="true"
                      style={{ display: "inline", verticalAlign: "-1px", marginInlineEnd: 4 }}
                    />
                    بدون رسوم مقدّمة · يمكن الإلغاء قبل ٣ ساعات
                  </small>
                </div>

                <p
                  style={{
                    display: "flex",
                    gap: "0.4rem",
                    alignItems: "center",
                    marginBlockStart: "0.8rem",
                    fontSize: "0.65rem",
                    color: "var(--muted)",
                  }}
                  aria-hidden="true"
                >
                  <Users size={11} /> للمجموعات فوق ٨ أشخاص، تواصل معنا مباشرة عبر الهاتف
                  <Mail size={11} style={{ marginInlineStart: "auto" }} /> {contact.email}
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
