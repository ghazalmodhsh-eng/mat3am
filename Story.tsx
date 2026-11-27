import { images, storyStats } from "../data";
import { Eyebrow } from "./ui";

export default function Story() {
  return (
    <section className="section section--cream story" id="story" aria-labelledby="story-title">
      <span className="story__quotemark" aria-hidden="true">
        “
      </span>
      <div className="container story__grid">
        <div className="story__media" data-reveal>
          <div className="story__main" data-reveal-img>
            <img
              src={images.storyChef}
              alt="يدا الشيف تعجنان عجين البيتزا على سطح خشبي مرشوش بالدقيق"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="story__inset">
            <img
              src={images.storyOven}
              alt="لمحات من فرن الحطب المشتعل داخل مطبخ فورنو نيرو"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="story__stamp" aria-label="تأسس عام 1962 في نابولي">
            <span>
              <b>1962</b>
              <span>NAPOLI</span>
            </span>
          </div>
        </div>

        <div className="story__body" data-reveal>
          <Eyebrow>La nostra storia · منذ ١٩٦٢</Eyebrow>
          <h2 className="section-title" id="story-title">
            ثلاثةُ أجيال،
            <br />
            و<em>وصفةٌ</em> لم تتغيّر.
          </h2>
          <p>
            بدأت الحكاية في زقاقٍ ضيّق في نابولي، حين أشعل الجدّ «روسي» فرنه الحجري
            الأول وعلّق لافتةً خشبية صغيرة. لم يكن يملك سوى الدقيق والماء والملح،
            ووصفة عجينٍ يتركها تنام يومين كاملين قبل أن تلمس النار.
          </p>
          <p>
            بعد ثلاثة أجيال، وصلت تلك النار إلى الرياض — مع نفس الصبر، ونفس الحطب،
            وحفنةٍ من ريحان نابولي. لم نضف شيئاً على الوصفة… ولم ننتزع منها حرفاً.
          </p>

          <div className="story__signature">
            <span className="sig">Rossi</span>
            <span className="sig-line" aria-hidden="true" />
            <small>
              ماتيو روسي
              <br />
              الشيف التنفيذي — الجيل الثالث
            </small>
          </div>

          <div className="story__stats">
            {storyStats.map((stat) => (
              <div className="story__stat" key={stat.label}>
                <strong>
                  <span data-count={stat.value}>{stat.value}</span>
                  {stat.suffix}
                </strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
