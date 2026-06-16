/**
 * lib/preview/fixtures.ts
 * Önizleme modu için sabit örnek veri.
 * Şekiller lib/queries.ts select'leriyle birebir aynıdır.
 * NEXT_PUBLIC_PREVIEW=1 olmadan bu dosya HİÇBİR ZAMAN çalışmaz
 * (queries.ts'teki erken-dönüş koşulları garanti eder).
 */

// ── UUID sabitleri ────────────────────────────────────────────────────────────
const CAT_ELBISE = "00000000-0000-4000-8000-000000000001";
const CAT_AKSESUAR = "00000000-0000-4000-8000-000000000002";
const CAT_YAZLIK = "00000000-0000-4000-8000-000000000003";

const FILTER_RENK = "00000000-0000-4000-8000-000000000010";
const FILTER_BEDEN = "00000000-0000-4000-8000-000000000011";
const FILTER_KUMAS = "00000000-0000-4000-8000-000000000012";
const FILTER_DESEN = "00000000-0000-4000-8000-000000000013";

const FO_BEJ = "00000000-0000-4000-8000-000000000020";
const FO_SIYAH = "00000000-0000-4000-8000-000000000021";
const FO_KREM = "00000000-0000-4000-8000-000000000022";
const FO_TOPRAK = "00000000-0000-4000-8000-000000000023";
const FO_PAMUK = "00000000-0000-4000-8000-000000000040";
const FO_KETEN_F = "00000000-0000-4000-8000-000000000041";
const FO_IPEK = "00000000-0000-4000-8000-000000000042";
const FO_VISKON = "00000000-0000-4000-8000-000000000043";
const FO_YUN = "00000000-0000-4000-8000-000000000044";
const FO_DUZ = "00000000-0000-4000-8000-000000000050";
const FO_CIZGILI = "00000000-0000-4000-8000-000000000051";
const FO_CICEKLI = "00000000-0000-4000-8000-000000000052";
const FO_DESENLI = "00000000-0000-4000-8000-000000000053";
const FO_XS = "00000000-0000-4000-8000-000000000030";
const FO_S = "00000000-0000-4000-8000-000000000031";
const FO_M = "00000000-0000-4000-8000-000000000032";
const FO_L = "00000000-0000-4000-8000-000000000033";
const FO_XL = "00000000-0000-4000-8000-000000000034";

// Unsplash görselleri — download-images.sh içindeki p1-p7 URL'leri
const IMG = [
  "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=1000&q=80", // p1
  "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=1000&q=80", // p2
  "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80", // p3
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=80", // p4
  "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=1000&q=80", // p5
  "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1000&q=80", // p6
  "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80", // p7
];

// ── Ürünler — getAllActiveProducts() şekli ────────────────────────────────────
export const products = [
  {
    id: "00000000-0000-4000-8000-000000000101",
    slug: "keten-midi-elbise",
    name: {
      tr: "Keten Midi Elbise",
      en: "Linen Midi Dress",
      de: "Leinen Midi-Kleid",
      ru: "Льняное миди-платье",
      uk: "Лляна міді-сукня",
    },
    description: {
      tr: "Doğal keten kumaş, relaxed kesim, midi boy.",
      en: "Natural linen fabric, relaxed cut, midi length.",
      de: "Natürlicher Leinenstoff, lockerer Schnitt, Midilänge.",
      ru: "Натуральная льняная ткань, свободный крой, длина миди.",
      uk: "Натуральна льняна тканина, вільний крій, довжина міді.",
    },
    price: 1290.0,
    currency: "TRY",
    gender: "kadin",
    images: [IMG[0]],
    shopier_url: "https://www.shopier.com",
    category_id: CAT_ELBISE,
    created_at: "2026-06-01T10:00:00Z",
    product_filter_options: [
      { filter_option_id: FO_BEJ },
      { filter_option_id: FO_M },
      { filter_option_id: FO_L },
      { filter_option_id: FO_KETEN_F },
      { filter_option_id: FO_DUZ },
    ],
  },
  {
    id: "00000000-0000-4000-8000-000000000102",
    slug: "yazlik-pamuk-elbise",
    name: {
      tr: "Yazlık Pamuk Elbise",
      en: "Summer Cotton Dress",
      de: "Sommer-Baumwollkleid",
      ru: "Летнее хлопковое платье",
      uk: "Літня бавовняна сукня",
    },
    description: {
      tr: "100% organik pamuk, hafif ve nefes alır.",
      en: "100% organic cotton, light and breathable.",
      de: "100 % Bio-Baumwolle, leicht und atmungsaktiv.",
      ru: "100 % органический хлопок, лёгкий и дышащий.",
      uk: "100 % органічна бавовна, легка та повітропроникна.",
    },
    price: 890.0,
    currency: "TRY",
    gender: "kadin",
    images: [IMG[1]],
    shopier_url: "https://www.shopier.com",
    category_id: CAT_YAZLIK,
    created_at: "2026-06-02T10:00:00Z",
    product_filter_options: [
      { filter_option_id: FO_KREM },
      { filter_option_id: FO_S },
      { filter_option_id: FO_M },
      { filter_option_id: FO_PAMUK },
      { filter_option_id: FO_DUZ },
    ],
  },
  {
    id: "00000000-0000-4000-8000-000000000103",
    slug: "hasir-omuz-cantasi",
    name: {
      tr: "Hasır Omuz Çantası",
      en: "Woven Shoulder Bag",
      de: "Gewebte Schultertasche",
      ru: "Плетёная сумка на плечо",
      uk: "Плетена сумка через плече",
    },
    description: {
      tr: "El örgüsü hasır, el yapımı, her tarza uyar.",
      en: "Hand-woven straw, handmade, suits every style.",
      de: "Handgeflochten, handgemacht, zu jedem Stil passend.",
      ru: "Ручное плетение, ручная работа, подходит к любому образу.",
      uk: "Ручне плетіння, ручна робота, підходить до будь-якого образу.",
    },
    price: 650.0,
    currency: "TRY",
    gender: "unisex",
    images: [IMG[2]],
    shopier_url: "https://www.shopier.com",
    category_id: CAT_AKSESUAR,
    created_at: "2026-06-03T10:00:00Z",
    product_filter_options: [
      { filter_option_id: FO_TOPRAK },
      { filter_option_id: FO_PAMUK },
      { filter_option_id: FO_DUZ },
    ],
  },
  {
    id: "00000000-0000-4000-8000-000000000104",
    slug: "ipek-kare-esarp",
    name: {
      tr: "İpek Kare Eşarp",
      en: "Silk Square Scarf",
      de: "Seidentuch quadratisch",
      ru: "Шёлковый квадратный платок",
      uk: "Шовкова квадратна хустка",
    },
    description: {
      tr: "%100 ipek, el baskısı desen, 90×90 cm.",
      en: "100% silk, hand-printed pattern, 90×90 cm.",
      de: "100 % Seide, handbedrucktes Muster, 90×90 cm.",
      ru: "100 % шёлк, ручная набивка, 90×90 см.",
      uk: "100 % шовк, ручний друк, 90×90 см.",
    },
    price: 980.0,
    currency: "TRY",
    gender: "unisex",
    images: [IMG[3]],
    shopier_url: "https://www.shopier.com",
    category_id: CAT_AKSESUAR,
    created_at: "2026-06-04T10:00:00Z",
    product_filter_options: [
      { filter_option_id: FO_BEJ },
      { filter_option_id: FO_SIYAH },
      { filter_option_id: FO_IPEK },
      { filter_option_id: FO_DESENLI },
    ],
  },
  {
    id: "00000000-0000-4000-8000-000000000105",
    slug: "bohem-maxi-elbise",
    name: {
      tr: "Bohem Maxi Elbise",
      en: "Boho Maxi Dress",
      de: "Boho-Maxikleid",
      ru: "Бохо макси-платье",
      uk: "Бохо максі-сукня",
    },
    description: {
      tr: "Akışkan viskoz, nakış detayı, maxi boy.",
      en: "Flowing viscose, embroidery detail, maxi length.",
      de: "Fließende Viskose, Stickdetail, Maxilänge.",
      ru: "Струящаяся вискоза, вышивка, длина макси.",
      uk: "Струмлива віскоза, вишивка, довжина максі.",
    },
    price: 1590.0,
    currency: "TRY",
    gender: "kadin",
    images: [IMG[4]],
    shopier_url: "https://www.shopier.com",
    category_id: CAT_ELBISE,
    created_at: "2026-06-05T10:00:00Z",
    product_filter_options: [
      { filter_option_id: FO_TOPRAK },
      { filter_option_id: FO_S },
      { filter_option_id: FO_M },
      { filter_option_id: FO_L },
      { filter_option_id: FO_VISKON },
      { filter_option_id: FO_CICEKLI },
    ],
  },
  {
    id: "00000000-0000-4000-8000-000000000106",
    slug: "rattan-kupe",
    name: {
      tr: "Rattan Küpe",
      en: "Rattan Earrings",
      de: "Rattan-Ohrringe",
      ru: "Серьги из ротанга",
      uk: "Сережки з ротангу",
    },
    description: {
      tr: "El yapımı rattan, hafif, bohem dokunuş.",
      en: "Handmade rattan, lightweight, bohemian touch.",
      de: "Handgemachtes Rattan, leicht, Boho-Touch.",
      ru: "Ручная работа из ротанга, лёгкие, богемный акцент.",
      uk: "Ручна робота з ротангу, легкі, богемний акцент.",
    },
    price: 320.0,
    currency: "TRY",
    gender: "unisex",
    images: [IMG[5]],
    shopier_url: "https://www.shopier.com",
    category_id: CAT_AKSESUAR,
    created_at: "2026-06-06T10:00:00Z",
    product_filter_options: [
      { filter_option_id: FO_TOPRAK },
      { filter_option_id: FO_PAMUK },
      { filter_option_id: FO_DUZ },
    ],
  },
  {
    id: "00000000-0000-4000-8000-000000000107",
    slug: "kimono-keten-hirka",
    name: {
      tr: "Kimono Keten Hırka",
      en: "Kimono Linen Cardigan",
      de: "Kimono-Leinenstrickjacke",
      ru: "Кимоно льняной кардиган",
      uk: "Кімоно льняний кардиган",
    },
    description: {
      tr: "Japon kimono kesimi, keten harman, one-size.",
      en: "Japanese kimono cut, linen blend, one-size.",
      de: "Japanischer Kimonoschnitt, Leinenmix, One-Size.",
      ru: "Японский крой кимоно, смесь льна, универсальный размер.",
      uk: "Японський крій кімоно, суміш льону, універсальний розмір.",
    },
    price: 1150.0,
    currency: "TRY",
    gender: "kadin",
    images: [IMG[6]],
    shopier_url: "https://www.shopier.com",
    category_id: CAT_YAZLIK,
    created_at: "2026-06-07T10:00:00Z",
    product_filter_options: [
      { filter_option_id: FO_KREM },
      { filter_option_id: FO_XS },
      { filter_option_id: FO_S },
      { filter_option_id: FO_M },
      { filter_option_id: FO_KETEN_F },
      { filter_option_id: FO_DUZ },
    ],
  },
] as const;

// ── Kategoriler — getActiveCategories() şekli ─────────────────────────────────
export const categories = [
  {
    id: CAT_ELBISE,
    slug: "elbise",
    name: { tr: "Elbise", en: "Dresses", de: "Kleider", ru: "Платья", uk: "Сукні" },
    sort_order: 1,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: CAT_AKSESUAR,
    slug: "aksesuar",
    name: {
      tr: "Aksesuar",
      en: "Accessories",
      de: "Accessoires",
      ru: "Аксессуары",
      uk: "Аксесуари",
    },
    sort_order: 2,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
  },
  {
    id: CAT_YAZLIK,
    slug: "yazlik",
    name: { tr: "Yazlık", en: "Summer", de: "Sommer", ru: "Летнее", uk: "Літнє" },
    sort_order: 3,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
  },
] as const;

// ── Filtreler — getActiveFilters() şekli (*, filter_options(*)) ───────────────
export const filters = [
  {
    id: FILTER_RENK,
    slug: "renk",
    name: { tr: "Renk", en: "Color", de: "Farbe", ru: "Цвет", uk: "Колір" },
    sort_order: 1,
    is_active: true,
    filter_options: [
      {
        id: FO_BEJ,
        filter_id: FILTER_RENK,
        slug: "bej",
        label: { tr: "Bej", en: "Beige", de: "Beige", ru: "Бежевый", uk: "Бежевий" },
        sort_order: 1,
      },
      {
        id: FO_SIYAH,
        filter_id: FILTER_RENK,
        slug: "siyah",
        label: { tr: "Siyah", en: "Black", de: "Schwarz", ru: "Чёрный", uk: "Чорний" },
        sort_order: 2,
      },
      {
        id: FO_KREM,
        filter_id: FILTER_RENK,
        slug: "krem",
        label: { tr: "Krem", en: "Cream", de: "Creme", ru: "Кремовый", uk: "Кремовий" },
        sort_order: 3,
      },
      {
        id: FO_TOPRAK,
        filter_id: FILTER_RENK,
        slug: "toprak",
        label: { tr: "Toprak", en: "Earthy", de: "Erdfarben", ru: "Земляной", uk: "Земляний" },
        sort_order: 4,
      },
    ],
  },
  {
    id: FILTER_BEDEN,
    slug: "beden",
    name: { tr: "Beden", en: "Size", de: "Größe", ru: "Размер", uk: "Розмір" },
    sort_order: 2,
    is_active: true,
    filter_options: [
      {
        id: FO_XS,
        filter_id: FILTER_BEDEN,
        slug: "xs",
        label: { tr: "XS", en: "XS", de: "XS", ru: "XS", uk: "XS" },
        sort_order: 1,
      },
      {
        id: FO_S,
        filter_id: FILTER_BEDEN,
        slug: "s",
        label: { tr: "S", en: "S", de: "S", ru: "S", uk: "S" },
        sort_order: 2,
      },
      {
        id: FO_M,
        filter_id: FILTER_BEDEN,
        slug: "m",
        label: { tr: "M", en: "M", de: "M", ru: "M", uk: "M" },
        sort_order: 3,
      },
      {
        id: FO_L,
        filter_id: FILTER_BEDEN,
        slug: "l",
        label: { tr: "L", en: "L", de: "L", ru: "L", uk: "L" },
        sort_order: 4,
      },
      {
        id: FO_XL,
        filter_id: FILTER_BEDEN,
        slug: "xl",
        label: { tr: "XL", en: "XL", de: "XL", ru: "XL", uk: "XL" },
        sort_order: 5,
      },
    ],
  },
  {
    id: FILTER_KUMAS,
    slug: "kumas",
    name: { tr: "Kumaş", en: "Fabric", de: "Stoff", ru: "Ткань", uk: "Тканина" },
    sort_order: 3,
    is_active: true,
    filter_options: [
      {
        id: FO_PAMUK,
        filter_id: FILTER_KUMAS,
        slug: "pamuk",
        label: { tr: "Pamuk", en: "Cotton", de: "Baumwolle", ru: "Хлопок", uk: "Бавовна" },
        sort_order: 1,
      },
      {
        id: FO_KETEN_F,
        filter_id: FILTER_KUMAS,
        slug: "keten",
        label: { tr: "Keten", en: "Linen", de: "Leinen", ru: "Лён", uk: "Льон" },
        sort_order: 2,
      },
      {
        id: FO_IPEK,
        filter_id: FILTER_KUMAS,
        slug: "ipek",
        label: { tr: "İpek", en: "Silk", de: "Seide", ru: "Шёлк", uk: "Шовк" },
        sort_order: 3,
      },
      {
        id: FO_VISKON,
        filter_id: FILTER_KUMAS,
        slug: "viskon",
        label: { tr: "Viskon", en: "Viscose", de: "Viskose", ru: "Вискоза", uk: "Віскоза" },
        sort_order: 4,
      },
      {
        id: FO_YUN,
        filter_id: FILTER_KUMAS,
        slug: "yun",
        label: { tr: "Yün", en: "Wool", de: "Wolle", ru: "Шерсть", uk: "Вовна" },
        sort_order: 5,
      },
    ],
  },
  {
    id: FILTER_DESEN,
    slug: "desen",
    name: { tr: "Desen", en: "Pattern", de: "Muster", ru: "Узор", uk: "Візерунок" },
    sort_order: 4,
    is_active: true,
    filter_options: [
      {
        id: FO_DUZ,
        filter_id: FILTER_DESEN,
        slug: "duz",
        label: { tr: "Düz", en: "Plain", de: "Uni", ru: "Однотон.", uk: "Однотон." },
        sort_order: 1,
      },
      {
        id: FO_CIZGILI,
        filter_id: FILTER_DESEN,
        slug: "cizgili",
        label: { tr: "Çizgili", en: "Striped", de: "Gestreift", ru: "Полоска", uk: "Смужка" },
        sort_order: 2,
      },
      {
        id: FO_CICEKLI,
        filter_id: FILTER_DESEN,
        slug: "cicekli",
        label: { tr: "Çiçekli", en: "Floral", de: "Geblümt", ru: "Цветочный", uk: "Квітковий" },
        sort_order: 3,
      },
      {
        id: FO_DESENLI,
        filter_id: FILTER_DESEN,
        slug: "desenli",
        label: {
          tr: "Desenli",
          en: "Patterned",
          de: "Gemustert",
          ru: "Узорный",
          uk: "Візерунчастий",
        },
        sort_order: 4,
      },
    ],
  },
] as const;

// ── Sıralama seçenekleri — getActiveSortOptions() şekli ───────────────────────
export const sortOptions = [
  {
    id: "00000000-0000-4000-8000-000000000201",
    slug: "newest",
    label: { tr: "Yeni Gelenler", en: "Newest", de: "Neueste", ru: "Новинки", uk: "Новинки" },
    field: "created_at",
    direction: "desc",
    is_default: true,
    is_active: true,
    sort_order: 1,
  },
  {
    id: "00000000-0000-4000-8000-000000000202",
    slug: "price_asc",
    label: {
      tr: "Artan Fiyat",
      en: "Price: Low-High",
      de: "Preis aufsteig.",
      ru: "Цена: ↑",
      uk: "Ціна: ↑",
    },
    field: "price",
    direction: "asc",
    is_default: false,
    is_active: true,
    sort_order: 2,
  },
  {
    id: "00000000-0000-4000-8000-000000000203",
    slug: "price_desc",
    label: {
      tr: "Azalan Fiyat",
      en: "Price: High-Low",
      de: "Preis abstieg.",
      ru: "Цена: ↓",
      uk: "Ціна: ↓",
    },
    field: "price",
    direction: "desc",
    is_default: false,
    is_active: true,
    sort_order: 3,
  },
] as const;

// ── Mağaza ayarları — getStoreSettings() şekli ───────────────────────────────
export const storeSettings = {
  id: 1,
  shopier_store_url: "https://www.shopier.com",
  phone: "+90 551 276 02 07",
  address: "Kumköy Mah., Manavgat / Antalya",
  instagram_url: "https://instagram.com",
  whatsapp_number: "+905512760207",
  updated_at: "2026-01-01T00:00:00Z",
} as const;

// ── Yasal belgeler ve override içerikler (site_content şekli) ────────────────
const LEGAL_DISCLAIMER_TR =
  "Bu belge bilgilendirme amaçlıdır ve hukuki tavsiye niteliği taşımaz. Yayına almadan önce avukat kontrolü gereklidir.";
const LEGAL_DISCLAIMER_EN =
  "This document is for informational purposes only and does not constitute legal advice. Attorney review is required before publication.";

export const siteContent: Record<
  string,
  { key: string; value: Record<string, string>; image_path: string | null }
> = {
  "legal.kvkk": {
    key: "legal.kvkk",
    image_path: null,
    value: {
      tr: `KVKK Aydınlatma Metni\n\n6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca, mağazamızı ziyaret ettiğinizde toplanan kişisel verileriniz (iletişim bilgileri, konum, IP adresi) yalnızca hizmet sunumu amacıyla işlenmektedir. Verileriniz üçüncü kişilerle paylaşılmaz. Ödeme ve satın alma işlemleri Shopier platformunda gerçekleştirilmekte olup bu kapsamdaki veriler Shopier'in gizlilik politikasına tabidir.\n\nSunabase ve Umami gibi yurt dışı kökenli hizmet sağlayıcıları kullandığımızdan verileriniz yurt dışına aktarılabilmektedir. Haklarınız için: Kumköy Mah., Manavgat / Antalya\n\nŞerh: ${LEGAL_DISCLAIMER_TR}`,
      en: `GDPR / Data Protection Disclosure\n\nPersonal data collected when you visit our store (contact information, location, IP address) is processed solely for service provision. Your data is not shared with third parties. Payment and purchase transactions are conducted on the Shopier platform and are subject to Shopier's privacy policy.\n\nWe use service providers based abroad (Supabase, Umami), which means your data may be transferred internationally. For your rights: Kumköy Mah., Manavgat / Antalya\n\nDisclaimer: ${LEGAL_DISCLAIMER_EN}`,
      de: "",
      ru: "",
      uk: "",
    },
  },
  "legal.gizlilik": {
    key: "legal.gizlilik",
    image_path: null,
    value: {
      tr: `Gizlilik ve Çerez Politikası\n\nBu web sitesi çerez kullanmamaktadır. Analitik veriler, gizlilik odaklı Umami platformu aracılığıyla çerez olmaksızın ve IP adresi anonim olarak toplanmaktadır.\n\nShopier ödeme sayfaları kendi çerez politikalarına tabidir.\n\nŞerh: ${LEGAL_DISCLAIMER_TR}`,
      en: `Privacy & Cookie Policy\n\nThis website does not use cookies. Analytics data is collected without cookies and with an anonymous IP address via the privacy-focused Umami platform.\n\nShopier payment pages are subject to their own cookie policies.\n\nDisclaimer: ${LEGAL_DISCLAIMER_EN}`,
      de: "",
      ru: "",
      uk: "",
    },
  },
  "legal.kullanim": {
    key: "legal.kullanim",
    image_path: null,
    value: {
      tr: `Kullanım Koşulları\n\nBu siteyi kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız:\n\n• Site içerikleri bilgilendirme amaçlıdır; herhangi bir garanti verilmemektedir.\n• Satın alma işlemleri yalnızca Shopier platformu üzerinden gerçekleştirilir.\n• Fikri mülkiyet hakları saklıdır; izinsiz kullanım yasaktır.\n\nŞerh: ${LEGAL_DISCLAIMER_TR}`,
      en: `Terms of Use\n\nBy using this site, you agree to the following terms:\n\n• Site content is for informational purposes; no warranty is given.\n• Purchases are conducted exclusively through the Shopier platform.\n• Intellectual property rights are reserved; unauthorized use is prohibited.\n\nDisclaimer: ${LEGAL_DISCLAIMER_EN}`,
      de: "",
      ru: "",
      uk: "",
    },
  },
  "legal.satis": {
    key: "legal.satis",
    image_path: null,
    value: {
      tr: `Satış, Teslimat ve İade Bilgilendirmesi\n\nSatış ve ödeme işlemleri Shopier platformunda gerçekleştirilmektedir. Mesafeli satış sözleşmesi, fatura ve yasal belgeler Shopier checkout'unda sunulmaktadır.\n\nCayma Hakkı: Teslimattan itibaren 14 gün içinde kullanılabilir (iade koşulları için Shopier yasal sayfasına bakınız).\n\nFiyatlar TL olup vergiler dahildir ve Shopier checkout fiyatıyla birebir aynıdır.\n\nŞerh: ${LEGAL_DISCLAIMER_TR}`,
      en: `Sales, Delivery & Returns Information\n\nSales and payment transactions take place on the Shopier platform. The distance sales contract, invoice and legal documents are provided during Shopier checkout.\n\nRight of Withdrawal: May be exercised within 14 days of delivery (see Shopier's legal page for return conditions).\n\nPrices are in TRY and inclusive of taxes, identical to Shopier checkout prices.\n\nDisclaimer: ${LEGAL_DISCLAIMER_EN}`,
      de: "",
      ru: "",
      uk: "",
    },
  },
};

// ── Tasarım token'ları — getThemeTokens() şekli (Faz 9D) ─────────────────────
// Mevcut palet varsayılanları; Studio değiştirinceye kadar geçerli.
export const theme = {
  colors: {
    bone: "#F6F4EF",
    linen: "#ECE8DF",
    sand: "#D8D2C4",
    taupe: "#9C8E78",
    clay: "#A67C52",
    charcoal: "#26231F",
    ink: "#121110",
    rust: "#8C3B2E",
  },
  fonts: {
    display: "Playfair Display",
    sans: "Montserrat",
  },
  spacing: {} as Record<string, string>,
  radius: {} as Record<string, string>,
} as const;

// ── Tek export nesnesi ────────────────────────────────────────────────────────
export const PREVIEW = {
  products,
  categories,
  filters,
  sortOptions,
  storeSettings,
  siteContent,
  theme,
};
