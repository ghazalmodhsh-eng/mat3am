const photo = (id: number, w: number, h: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const images = {
  heroPizza: photo(24786266, 1200, 1200),
  storyChef: photo(34413615, 900, 1150),
  storyOven: photo(29626982, 760, 560),
  ovenFire: photo(13736876, 1900, 1100),
  interior: photo(941861, 1600, 1000),
  dough: photo(33593107, 900, 700),
};

export type Category = "signature" | "classic" | "veg";

export type MenuItem = {
  id: string;
  name: string;
  italian: string;
  desc: string;
  longDesc: string;
  price: number;
  img: string;
  category: Category;
  tags: string[];
  heat?: boolean;
  badge?: string;
};

export const categories: { id: Category; label: string; note: string }[] = [
  { id: "signature", label: "توقيع الشيف", note: "SIGNATURE" },
  { id: "classic", label: "الكلاسيكية", note: "CLASSICHE" },
  { id: "veg", label: "نباتية", note: "VERDURA" },
];

export const menu: MenuItem[] = [
  {
    id: "margherita",
    name: "مارغريتا د.و.ب",
    italian: "Margherita D.O.P.",
    desc: "طماطم سان مارزانو، موزاريلا بوفالو، ريحان، زيت زيتون بكر.",
    longDesc:
      "وصفة نابولي الأصلية بلا حجاب: طماطم سان مارزانو المطحونة يدوياً، موزاريلا بوفالو كامبانيا، وريحان يقطف قبل الخبز بلحظات. تُخبز ٩٠ ثانية فقط، فيبقى القلب طرياً والأطراف محروقة بنكهة الحطب.",
    price: 48,
    img: photo(24786266, 1000, 900),
    category: "signature",
    tags: ["نباتي", "الأكثر طلباً", "D.O.P"],
    badge: "الأيقونة",
  },
  {
    id: "tartufo",
    name: "تارتوفو إي بوراتا",
    italian: "Tartufo e Burrata",
    desc: "كريمة كمأة سوداء، بوراتا كريمية، بورتوبيلو، زعتر بري.",
    longDesc:
      "بوراتا كاملة تُوضع بعد الخروج من الفرن مباشرة، فوق قاعدة من كريمة الكمأة السوداء والفطر المشوي بزيت الزيتون. نكهة عميقة، غنية، ومكتنزة — لمن يعرف الفرق.",
    price: 72,
    img: photo(19808760, 1000, 900),
    category: "signature",
    tags: ["نباتي", "كمأة"],
    badge: "توقيع الشيف",
  },
  {
    id: "prosciutto",
    name: "بروشوتو إي روكولا",
    italian: "Prosciutto e Rucola",
    desc: "بروشوتو كرودو ٢٤ شهراً، جرجير، بارميزان، بندق محمص.",
    longDesc:
      "بروشوتو كرودو مُعتّق ٢٤ شهراً يُشرّح رقيقاً فوق بيتزا ساخنة، مع جرجير طازج، رقائق بارميزان ريجانو، وبندق محمّص. توازن مثالي بين الملوحة والحلاوة والدفء.",
    price: 68,
    img: photo(32764492, 1000, 900),
    category: "signature",
    tags: ["بروشوتو", "مميز"],
  },
  {
    id: "capricciosa",
    name: "كابتشوزا",
    italian: "Capricciosa",
    desc: "فطر، أرضي شوكي، زيتون كالاماتا، بروشوتو كوتو، ريحان.",
    longDesc:
      "بيتزا الحي الإيطالي بامتياز: فطر مشوي، قلب أرضي شوكي، زيتون كالاماتا، وبروشوتو كوتو. خليط غني متوازن، مقطّع بالسكين لا بالفرن، تماماً كما في تراتوريات روما.",
    price: 56,
    img: photo(19260834, 1000, 900),
    category: "classic",
    tags: ["كلاسيكي"],
  },
  {
    id: "diavola",
    name: "ديافولا",
    italian: "Diavola",
    desc: "سلامي حار، فلفل كالابريا، موزاريلا، عسل حار.",
    longDesc:
      "للعشّاق الذين لا يخافون النار. سلامي كالابريا الحار، فلفل أحمر مجفف، ورشة عسل حار تحوّل كل قضمة إلى اشتعال جميل. اطلبها مع كوب من الأجليانيكو المبرّد.",
    price: 54,
    img: photo(18437684, 1000, 900),
    category: "classic",
    tags: ["حار", "مميز"],
    heat: true,
    badge: "حارة",
  },
  {
    id: "formaggi",
    name: "كواترو فورماجي",
    italian: "Quattro Formaggi",
    desc: "أربعة أجبان إيطالية، كمثرى مشوية، جوز، صوص عسل.",
    longDesc:
      "موزاريلا، جورجونزولا، بارميزان، وبيوكانتي رومانو تذوب معاً، فوقها كمثرى مشوية بالعسل والزعتر. حلاوة الفاكهة تكسر حدّة الأجبان — ثنائي لا يخيب.",
    price: 58,
    img: photo(32035731, 1000, 900),
    category: "classic",
    tags: ["أجبان", "نباتي"],
  },
  {
    id: "ortolana",
    name: "أورتولانا",
    italian: "Ortolana",
    desc: "باذنجان مشوي، كوسا، فلفل ألوان، طماطم كرزية، ريحان.",
    longDesc:
      "حديقة صغيرة على العجين. خضار موسمية تُشوى على نار البلوط قبل وضعها، مع طماطم كرزية حلوة وريحان طازج. خفيفة، ملوّنة، وشهية بلا مجاملة.",
    price: 46,
    img: photo(26756759, 1000, 900),
    category: "veg",
    tags: ["نباتي", "خضار موسمية"],
  },
  {
    id: "verde",
    name: "بوراتا فيردي",
    italian: "Burrata Verde",
    desc: "بوراتا، بيستو ريحان، طماطم كرزية، جرجير، صنوبر.",
    longDesc:
      "قاعدة بيضاء من موزاريلا بوفالو، بيستو ريحان محضّر في المطبخ، ثم بوراتا كاملة وطماطم كرزية مشوية. نفتحها أمامك على الطاولة، ونترك الصنوبر المحمص يتولى البقية.",
    price: 62,
    img: photo(19252766, 1000, 900),
    category: "veg",
    tags: ["نباتي", "بوراتا"],
    badge: "نباتية",
  },
];

export const marqueeWords = [
  "حطب بلوط",
  "عجين ٤٨ ساعة",
  "موزاريلا بوفالو",
  "فرن حجري ٤٨٠°",
  "وصفة منذ ١٩٦٢",
  "صنع في نابولي",
];

export const heroStats = [
  { value: "4.9", label: "تقييم الضيوف", suffix: "/5" },
  { value: "2,400", label: "تقييم موثّق", suffix: "+" },
  { value: "48", label: "ساعة تخمير", suffix: "h" },
];

export const storyStats = [
  { value: 63, suffix: "", label: "عاماً من النار" },
  { value: 12, suffix: "", label: "بيتزا موقّعة" },
  { value: 480, suffix: "°", label: "حرارة الفرن" },
];

export const reviews = [
  {
    name: "سارة العتيبي",
    initials: "س",
    role: "ضيفة دائمة · الرياض",
    text: "أفضل مارغريتا ذُقتها خارج نابولي. العجينة خفيفة، الأطراف محروقة بشكل مثالي، والخدمة راقية دون تكلّف. المكان أصبح عادتنا كل خميس.",
    stars: 5,
    date: "مايو ٢٠٢٥",
  },
  {
    name: "عبدالله الحربي",
    initials: "ع",
    role: "ذوّاقة طعام",
    text: "الكمأة والبوراتا مزيج يستحق العودة إليه. الأجواء دافئة وكأنك في تراتوريا إيطالية صغيرة، والإضاءة وحدها تجعل العشاء تجربة.",
    stars: 5,
    date: "أبريل ٢٠٢٥",
  },
  {
    name: "نورة القحطاني",
    initials: "ن",
    role: "مدوّنة سفر",
    text: "حجزت عشاءً عائلياً وكانت التجربة كاملة: من الاستقبال حتى التيراميسو. تفاصيل صغيرة بمعايير كبيرة — هذا ما يميّز فورنو نيرو.",
    stars: 5,
    date: "مارس ٢٠٢٥",
  },
];

export const gallery = [
  {
    id: 19602378,
    title: "من الفرن إلى الطاولة",
    caption: "كل بيتزا تُقدَّم خلال دقيقتين من خروجها",
    cls: "gi--hero",
    img: photo(19602378, 1300, 900),
  },
  {
    id: 13736876,
    title: "النار الأم",
    caption: "فرننا الحجري، ٤٨٠ درجة، حطب بلوط",
    cls: "gi--tall",
    img: photo(13736876, 900, 1200),
  },
  {
    id: 28841111,
    title: "طاولة الأنتيپاستي",
    caption: "بوراتا، طماطم، وريحان",
    cls: "gi--mid",
    img: photo(28841111, 900, 900),
  },
  {
    id: 36791051,
    title: "أپيريتيفو",
    caption: "سبريتز برتقالي وعصر إيطالي",
    cls: "gi--small",
    img: photo(36791051, 800, 1000),
  },
  {
    id: 21792440,
    title: "صالة العائلة",
    caption: "أجواء دافئة لثمانية أو ثمانين",
    cls: "gi--small",
    img: photo(21792440, 900, 700),
  },
];

export const hours = [
  { day: "الأحد — الخميس", time: "١:٠٠ ظهراً · ١٢:٠٠ منتصف الليل" },
  { day: "الجمعة — السبت", time: "١:٠٠ ظهراً · ١:٣٠ صباحاً" },
];

export const contact = {
  address: "طريق الأمير محمد بن سلمان، حي الياسمين، الرياض",
  phone: "+966 11 234 5678",
  phoneHref: "tel:+966112345678",
  email: "hello@fornonero.sa",
  instagram: "@fornonero.riyadh",
};

export const navLinks = [
  { href: "#home", label: "الرئيسية" },
  { href: "#story", label: "حكايتنا" },
  { href: "#menu", label: "القائمة" },
  { href: "#fire", label: "الفرن" },
  { href: "#gallery", label: "الأجواء" },
  { href: "#book", label: "الحجز" },
];

export const sizeOptions = [
  { id: "26" as const, label: "٢٦ سم", delta: 0 },
  { id: "32" as const, label: "٣٢ سم", delta: 14 },
];

export type SizeId = "26" | "32";
export const extraFor = (size: SizeId) => (size === "32" ? 14 : 0);
