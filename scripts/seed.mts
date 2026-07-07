/**
 * Manavgat Butik — scripts/seed.mts
 * Çalıştır: npx tsx scripts/seed.mts
 * Gerekli env: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
 *
 * Not: Admin/owner hesap mekanizması kaldırıldı (2026-06-15). Seed yalnız
 * içerik (kategori/filtre/sıralama/ayar/ürün/site_content) yazar; içerik
 * yönetimi artık Supabase Dashboard üzerinden (service_role) yapılır.
 */

import { createClient } from "@supabase/supabase-js";
import * as fs from "fs";
import * as path from "path";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !serviceKey) {
  console.error("Eksik env değişkeni. .env.local dosyasını kontrol et.");
  process.exit(1);
}

const sb = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

async function seedCategories() {
  console.log("Kategoriler ekleniyor...");
  const categories = [
    {
      slug: "elbise",
      name: { tr: "Elbise", en: "Dresses", de: "Kleider", ru: "Платья" },
      sort_order: 1,
    },
    {
      slug: "aksesuar",
      name: { tr: "Aksesuar", en: "Accessories", de: "Accessoires", ru: "Аксессуары" },
      sort_order: 2,
    },
    {
      slug: "yazlik",
      name: { tr: "Yazlık", en: "Summer", de: "Sommer", ru: "Летнее" },
      sort_order: 3,
    },
  ];
  const { error } = await sb.from("categories").upsert(categories, { onConflict: "slug" });
  if (error) throw error;
}

async function seedFilters() {
  console.log("Filtreler ekleniyor...");

  const { data: colors, error: e1 } = await sb
    .from("filters")
    .upsert(
      { slug: "renk", name: { tr: "Renk", en: "Color", de: "Farbe", ru: "Цвет" }, sort_order: 1 },
      { onConflict: "slug" },
    )
    .select("id")
    .single();
  if (e1) throw e1;

  const { data: sizes, error: e2 } = await sb
    .from("filters")
    .upsert(
      {
        slug: "beden",
        name: { tr: "Beden", en: "Size", de: "Größe", ru: "Размер" },
        sort_order: 2,
      },
      { onConflict: "slug" },
    )
    .select("id")
    .single();
  if (e2) throw e2;

  const colorOptions = [
    {
      filter_id: colors.id,
      slug: "bej",
      label: { tr: "Bej", en: "Beige", de: "Beige", ru: "Бежевый" },
      sort_order: 1,
    },
    {
      filter_id: colors.id,
      slug: "siyah",
      label: { tr: "Siyah", en: "Black", de: "Schwarz", ru: "Чёрный" },
      sort_order: 2,
    },
    {
      filter_id: colors.id,
      slug: "krem",
      label: { tr: "Krem", en: "Cream", de: "Creme", ru: "Кремовый" },
      sort_order: 3,
    },
    {
      filter_id: colors.id,
      slug: "toprak",
      label: { tr: "Toprak", en: "Earthy", de: "Erdfarben", ru: "Земляной" },
      sort_order: 4,
    },
  ];
  const sizeOptions = [
    {
      filter_id: sizes.id,
      slug: "xs",
      label: { tr: "XS", en: "XS", de: "XS", ru: "XS" },
      sort_order: 1,
    },
    {
      filter_id: sizes.id,
      slug: "s",
      label: { tr: "S", en: "S", de: "S", ru: "S" },
      sort_order: 2,
    },
    {
      filter_id: sizes.id,
      slug: "m",
      label: { tr: "M", en: "M", de: "M", ru: "M" },
      sort_order: 3,
    },
    {
      filter_id: sizes.id,
      slug: "l",
      label: { tr: "L", en: "L", de: "L", ru: "L" },
      sort_order: 4,
    },
    {
      filter_id: sizes.id,
      slug: "xl",
      label: { tr: "XL", en: "XL", de: "XL", ru: "XL" },
      sort_order: 5,
    },
  ];

  const { error: e3 } = await sb
    .from("filter_options")
    .upsert(colorOptions, { onConflict: "filter_id,slug" });
  if (e3) throw e3;
  const { error: e4 } = await sb
    .from("filter_options")
    .upsert(sizeOptions, { onConflict: "filter_id,slug" });
  if (e4) throw e4;

  // kumas
  const { data: kumasFilter, error: e5 } = await sb
    .from("filters")
    .upsert(
      {
        slug: "kumas",
        name: { tr: "Kumaş", en: "Fabric", de: "Stoff", ru: "Ткань", uk: "Тканина" },
        sort_order: 3,
      },
      { onConflict: "slug" },
    )
    .select("id")
    .single();
  if (e5) throw e5;

  const kumasOptions = [
    {
      filter_id: kumasFilter.id,
      slug: "pamuk",
      label: { tr: "Pamuk", en: "Cotton", de: "Baumwolle", ru: "Хлопок", uk: "Бавовна" },
      sort_order: 1,
    },
    {
      filter_id: kumasFilter.id,
      slug: "keten",
      label: { tr: "Keten", en: "Linen", de: "Leinen", ru: "Лён", uk: "Льон" },
      sort_order: 2,
    },
    {
      filter_id: kumasFilter.id,
      slug: "ipek",
      label: { tr: "İpek", en: "Silk", de: "Seide", ru: "Шёлк", uk: "Шовк" },
      sort_order: 3,
    },
    {
      filter_id: kumasFilter.id,
      slug: "viskon",
      label: { tr: "Viskon", en: "Viscose", de: "Viskose", ru: "Вискоза", uk: "Віскоза" },
      sort_order: 4,
    },
    {
      filter_id: kumasFilter.id,
      slug: "yun",
      label: { tr: "Yün", en: "Wool", de: "Wolle", ru: "Шерсть", uk: "Вовна" },
      sort_order: 5,
    },
  ];
  const { error: e6 } = await sb
    .from("filter_options")
    .upsert(kumasOptions, { onConflict: "filter_id,slug" });
  if (e6) throw e6;

  // desen
  const { data: desenFilter, error: e7 } = await sb
    .from("filters")
    .upsert(
      {
        slug: "desen",
        name: { tr: "Desen", en: "Pattern", de: "Muster", ru: "Узор", uk: "Візерунок" },
        sort_order: 4,
      },
      { onConflict: "slug" },
    )
    .select("id")
    .single();
  if (e7) throw e7;

  const desenOptions = [
    {
      filter_id: desenFilter.id,
      slug: "duz",
      label: { tr: "Düz", en: "Plain", de: "Uni", ru: "Однотон.", uk: "Однотон." },
      sort_order: 1,
    },
    {
      filter_id: desenFilter.id,
      slug: "cizgili",
      label: { tr: "Çizgili", en: "Striped", de: "Gestreift", ru: "Полоска", uk: "Смужка" },
      sort_order: 2,
    },
    {
      filter_id: desenFilter.id,
      slug: "cicekli",
      label: { tr: "Çiçekli", en: "Floral", de: "Geblümt", ru: "Цветочный", uk: "Квітковий" },
      sort_order: 3,
    },
    {
      filter_id: desenFilter.id,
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
  ];
  const { error: e8 } = await sb
    .from("filter_options")
    .upsert(desenOptions, { onConflict: "filter_id,slug" });
  if (e8) throw e8;
}

async function seedSortOptions() {
  console.log("Sıralama seçenekleri ekleniyor...");
  const opts = [
    {
      slug: "newest",
      label: { tr: "Yeni Gelenler", en: "Newest", de: "Neueste", ru: "Новинки" },
      field: "created_at",
      direction: "desc",
      is_default: true,
      sort_order: 1,
    },
    {
      slug: "price_asc",
      label: { tr: "Artan Fiyat", en: "Price: Low-High", de: "Preis aufsteig.", ru: "Цена: ↑" },
      field: "price",
      direction: "asc",
      is_default: false,
      sort_order: 2,
    },
    {
      slug: "price_desc",
      label: { tr: "Azalan Fiyat", en: "Price: High-Low", de: "Preis abstieg.", ru: "Цена: ↓" },
      field: "price",
      direction: "desc",
      is_default: false,
      sort_order: 3,
    },
  ];
  const { error } = await sb.from("sort_options").upsert(opts, { onConflict: "slug" });
  if (error) throw error;
}

async function seedStoreSettings() {
  console.log("Mağaza ayarları ekleniyor...");
  const { error } = await sb.from("store_settings").upsert(
    {
      id: 1,
      shopier_store_url: "",
      phone: "+90 551 276 02 07",
      address: "Kumköy Mah., Manavgat / Antalya",
      instagram_url: "https://instagram.com/",
      whatsapp_number: "+905512760207",
    },
    { onConflict: "id" },
  );
  if (error) throw error;
}

async function uploadImage(localPath: string, storagePath: string): Promise<string | null> {
  if (!fs.existsSync(localPath)) {
    console.warn(`    Görsel bulunamadı: ${localPath} — atlanıyor`);
    return null;
  }
  const file = fs.readFileSync(localPath);
  const ext = path.extname(localPath).replace(".", "");
  const mime = ext === "jpg" ? "image/jpeg" : `image/${ext}`;
  const { error } = await sb.storage.from("product-images").upload(storagePath, file, {
    contentType: mime,
    upsert: true,
  });
  if (error) {
    console.warn(`    Storage hata: ${error.message}`);
    return null;
  }
  const {
    data: { publicUrl },
  } = sb.storage.from("product-images").getPublicUrl(storagePath);
  return publicUrl;
}

async function seedProducts() {
  console.log("Ürünler ekleniyor...");

  const { data: cats } = await sb.from("categories").select("id,slug");
  const catMap = Object.fromEntries((cats ?? []).map((c) => [c.slug, c.id]));

  const { data: foRows } = await sb.from("filter_options").select("id,slug,filter_id");
  const { data: fRows } = await sb.from("filters").select("id,slug");
  const filterSlugToId = Object.fromEntries((fRows ?? []).map((f) => [f.slug, f.id]));
  const optionKey = (filterSlug: string, optionSlug: string) => {
    const filterId = filterSlugToId[filterSlug];
    return (
      (foRows ?? []).find((o) => o.filter_id === filterId && o.slug === optionSlug)?.id ?? null
    );
  };

  const products = [
    {
      slug: "keten-midi-elbise",
      status: "active",
      gender: "kadin",
      name: {
        tr: "Keten Midi Elbise",
        en: "Linen Midi Dress",
        de: "Leinen Midi-Kleid",
        ru: "Льняное миди-платье",
      },
      description: {
        tr: "Doğal keten kumaş, relaxed kesim, midi boy.",
        en: "Natural linen fabric, relaxed cut, midi length.",
        de: "Natürlicher Leinenstoff, lockerer Schnitt, Midilänge.",
        ru: "Натуральная льняная ткань, свободный крой, длина миди.",
      },
      price: 1290.0,
      category_id: catMap["elbise"],
      imgFile: "p1.jpg",
      filters: [
        { f: "renk", o: "bej" },
        { f: "beden", o: "m" },
        { f: "beden", o: "l" },
        { f: "kumas", o: "keten" },
        { f: "desen", o: "duz" },
      ],
    },
    {
      slug: "yazlik-pamuk-elbise",
      status: "active",
      gender: "kadin",
      name: {
        tr: "Yazlık Pamuk Elbise",
        en: "Summer Cotton Dress",
        de: "Sommer-Baumwollkleid",
        ru: "Летнее хлопковое платье",
      },
      description: {
        tr: "100% organik pamuk, hafif ve nefes alır.",
        en: "100% organic cotton, light and breathable.",
        de: "100 % Bio-Baumwolle, leicht und atmungsaktiv.",
        ru: "100 % органический хлопок, лёгкий и дышащий.",
      },
      price: 890.0,
      category_id: catMap["yazlik"],
      imgFile: "p2.jpg",
      filters: [
        { f: "renk", o: "krem" },
        { f: "beden", o: "s" },
        { f: "beden", o: "m" },
        { f: "kumas", o: "pamuk" },
        { f: "desen", o: "duz" },
      ],
    },
    {
      slug: "hasir-omuz-cantasi",
      status: "active",
      gender: "unisex",
      name: {
        tr: "Hasır Omuz Çantası",
        en: "Woven Shoulder Bag",
        de: "Gewebte Schultertasche",
        ru: "Плетёная сумка на плечо",
      },
      description: {
        tr: "El örgüsü hasır, el yapımı, her tarza uyar.",
        en: "Hand-woven straw, handmade, suits every style.",
        de: "Handgeflochten, handgemacht, zu jedem Stil passend.",
        ru: "Ручное плетение, ручная работа, подходит к любому образу.",
      },
      price: 650.0,
      category_id: catMap["aksesuar"],
      imgFile: "p3.jpg",
      filters: [
        { f: "renk", o: "toprak" },
        { f: "kumas", o: "pamuk" },
        { f: "desen", o: "duz" },
      ],
    },
    {
      slug: "ipek-kare-esarp",
      status: "active",
      gender: "unisex",
      name: {
        tr: "İpek Kare Eşarp",
        en: "Silk Square Scarf",
        de: "Seidentuch quadratisch",
        ru: "Шёлковый квадратный платок",
      },
      description: {
        tr: "%100 ipek, el baskısı desen, 90×90 cm.",
        en: "100% silk, hand-printed pattern, 90×90 cm.",
        de: "100 % Seide, handbedrucktes Muster, 90×90 cm.",
        ru: "100 % шёлк, ручная набивка, 90×90 см.",
      },
      price: 980.0,
      category_id: catMap["aksesuar"],
      imgFile: "p4.jpg",
      filters: [
        { f: "renk", o: "bej" },
        { f: "renk", o: "siyah" },
        { f: "kumas", o: "ipek" },
        { f: "desen", o: "desenli" },
      ],
    },
    {
      slug: "bohem-maxi-elbise",
      status: "active",
      gender: "kadin",
      name: {
        tr: "Bohem Maxi Elbise",
        en: "Boho Maxi Dress",
        de: "Boho-Maxikleid",
        ru: "Бохо макси-платье",
      },
      description: {
        tr: "Akışkan viskoz, nakış detayı, maxi boy.",
        en: "Flowing viscose, embroidery detail, maxi length.",
        de: "Fließende Viskose, Stickdetail, Maxilänge.",
        ru: "Струящаяся вискоза, вышивка, длина макси.",
      },
      price: 1590.0,
      category_id: catMap["elbise"],
      imgFile: "p5.jpg",
      filters: [
        { f: "renk", o: "toprak" },
        { f: "beden", o: "s" },
        { f: "beden", o: "m" },
        { f: "beden", o: "l" },
        { f: "kumas", o: "viskon" },
        { f: "desen", o: "cicekli" },
      ],
    },
    {
      slug: "rattan-kupe",
      status: "active",
      gender: "unisex",
      name: {
        tr: "Rattan Küpe",
        en: "Rattan Earrings",
        de: "Rattan-Ohrringe",
        ru: "Серьги из ротанга",
      },
      description: {
        tr: "El yapımı rattan, hafif, bohem dokunuş.",
        en: "Handmade rattan, lightweight, bohemian touch.",
        de: "Handgemachtes Rattan, leicht, Boho-Touch.",
        ru: "Ручная работа из ротанга, лёгкие, богемный акцент.",
      },
      price: 320.0,
      category_id: catMap["aksesuar"],
      imgFile: "p6.jpg",
      filters: [
        { f: "renk", o: "toprak" },
        { f: "kumas", o: "pamuk" },
        { f: "desen", o: "duz" },
      ],
    },
    {
      slug: "kimono-keten-hirka",
      status: "active",
      gender: "kadin",
      name: {
        tr: "Kimono Keten Hırka",
        en: "Kimono Linen Cardigan",
        de: "Kimono-Leinenstrickjacke",
        ru: "Кимоно льняной кардиган",
      },
      description: {
        tr: "Japon kimono kesimi, keten harman, one-size.",
        en: "Japanese kimono cut, linen blend, one-size.",
        de: "Japanischer Kimonoschnitt, Leinenmix, One-Size.",
        ru: "Японский крой кимоно, смесь льна, универсальный размер.",
      },
      price: 1150.0,
      category_id: catMap["yazlik"],
      imgFile: "p7.jpg",
      filters: [
        { f: "renk", o: "krem" },
        { f: "beden", o: "xs" },
        { f: "beden", o: "s" },
        { f: "beden", o: "m" },
        { f: "kumas", o: "keten" },
        { f: "desen", o: "duz" },
      ],
    },
  ];

  for (const p of products) {
    const imgLocal = path.join("legacy-static", "assets", "img", p.imgFile);
    const imgUrl = await uploadImage(imgLocal, `products/${p.slug}/${p.imgFile}`);
    const images = imgUrl ? [imgUrl] : [];

    const { data: product, error: pe } = await sb
      .from("products")
      .upsert(
        {
          slug: p.slug,
          name: p.name,
          description: p.description,
          price: p.price,
          currency: "TRY",
          category_id: p.category_id,
          gender: p.gender as "kadin" | "erkek" | "unisex",
          images,
          status: p.status as "active",
          stock_quantity: 10,
          sync_status: "pending",
        },
        { onConflict: "slug" },
      )
      .select("id")
      .single();

    if (pe) {
      console.error(`  Ürün hatası (${p.slug}):`, pe.message);
      continue;
    }

    // filter options
    const foInserts = p.filters
      .map((f) => optionKey(f.f, f.o))
      .filter(Boolean)
      .map((filter_option_id) => ({ product_id: product!.id, filter_option_id }));

    if (foInserts.length) {
      const { error: fe } = await sb
        .from("product_filter_options")
        .upsert(foInserts, { onConflict: "product_id,filter_option_id" });
      if (fe) console.warn(`  Filter options hatası (${p.slug}):`, fe.message);
    }

    console.log(`  + ${p.slug}`);
  }
}

const LEGAL_DISCLAIMER_TR =
  "Bu belge bilgilendirme amaçlıdır ve hukuki tavsiye niteliği taşımaz. Yayına almadan önce avukat kontrolü gereklidir.";

async function seedSiteContent() {
  console.log("Site içerikleri ekleniyor...");
  const entries = [
    {
      key: "legal.kvkk",
      value: {
        // [DOLDURULACAK] işaretli alanlar (unvan, e-posta) yayına almadan önce
        // Studio İçerik sekmesinden gerçek değerlerle değiştirilir (2026-07-07).
        tr: `KVKK Aydınlatma Metni\n\nVeri Sorumlusu: [İşletme unvanı / işletme sahibinin adı soyadı] ("Manavgat Butik")\nAdres: Kumköy Mah., Manavgat / Antalya\nTelefon: +90 551 276 02 07\nE-posta: [iletişim e-posta adresi]\n\nBu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca hazırlanmıştır.\n\n1. Hangi veriler, hangi amaçla, hangi hukuki sebeple işlenir?\n\nBu sitede üyelik, kayıt veya iletişim formu yoktur; ad, soyad, e-posta gibi verileriniz tarafımızca toplanmaz. Ziyaretiniz sırasında otomatik yollarla (tarayıcınız aracılığıyla) yalnızca şu sınırlı veriler işlenir:\n\n- IP adresi (yalnız ilk ziyarette): site dilinin bulunduğunuz ülkeye göre otomatik seçilmesi amacıyla tarayıcınız ipwho.is servisine yalnızca ülke kodu sorgusu yapar. Bu işlem sunucularımızdan geçmez ve IP adresiniz tarafımızca saklanmaz. Hukuki sebep: KVKK md. 5/2-f (meşru menfaat).\n- Dil tercihi: seçtiğiniz dil yalnızca kendi cihazınızın tarayıcı deposunda (localStorage) saklanır; tarafımıza iletilmez.\n- Teknik erişim kayıtları: sayfaların ve ürün görsellerinin sunulması sırasında IP adresiniz, barındırma sağlayıcılarımızın (GitHub Pages, Supabase) sunucularına teknik zorunluluk gereği iletilir. Hukuki sebep: KVKK md. 5/2-f (hizmetin sunulabilmesi için zorunlu meşru menfaat).\n- Ziyaret istatistikleri (kullanılıyorsa): çerez kullanmayan Umami aracıyla sayfa görüntüleme ve tıklama sayıları anonim olarak ölçülür; IP adresiniz saklanmaz. Hukuki sebep: KVKK md. 5/2-f.\n\n2. Aktarım\n\nYukarıdaki sınırlı veriler, hizmetin sunulması amacıyla yurt dışında bulunan barındırma ve istatistik sağlayıcılarına (GitHub, Supabase, Umami, ipwho.is) teknik olarak iletilir; bunun dışında hiçbir üçüncü kişiyle paylaşılmaz ve reklam/pazarlama amacıyla kullanılmaz. "Satın Al" veya WhatsApp bağlantılarına tıkladığınızda ilgili platformların (Shopier, WhatsApp) kendi gizlilik politikaları geçerlidir.\n\n3. Haklarınız (KVKK md. 11)\n\nKişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse buna ilişkin bilgi talep etme, işlenme amacına uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme, silinmesini veya yok edilmesini isteme, bu işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle yapılan analiz sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.\n\nBaşvurularınızı yukarıdaki adrese yazılı olarak veya [iletişim e-posta adresi] üzerinden iletebilirsiniz; başvurular en geç 30 gün içinde ücretsiz olarak yanıtlanır.\n\nŞerh: ${LEGAL_DISCLAIMER_TR}`,
        en: "",
        de: "",
        ru: "",
        uk: "",
      },
    },
    {
      key: "legal.gizlilik",
      value: {
        tr: `Gizlilik ve Çerez Politikası\n\nBu site çerez (cookie) kullanmaz; bu nedenle çerez onay bandı gösterilmez.\n\nÇerez benzeri teknolojiler: Yalnızca dil tercihinizi hatırlamak için tarayıcınızın yerel deposu (localStorage) kullanılır. Bu kayıt sitenin temel işlevi için gereklidir ("kesinlikle gerekli" sınıfı), cihazınızdan dışarı gönderilmez ve tarayıcı verilerinizi temizleyerek istediğiniz an silebilirsiniz.\n\nCoğrafi dil yönlendirmesi: Siteye ilk girişinizde dilin otomatik seçilmesi için tarayıcınız ipwho.is servisine yalnızca ülke kodu sorgusu yapar; bu servis kayıt tutmaz, sorgu sunucularımızdan geçmez ve IP adresiniz tarafımızca saklanmaz. Dili elle değiştirdiğinizde tercihiniz cihazınıza kaydedilir ve bir daha sorgu yapılmaz.\n\nZiyaret istatistikleri (kullanılıyorsa): Ziyaret sayıları, çerez kullanmayan ve IP adresini saklamayan Umami aracıyla anonim olarak ölçülür.\n\nÜçüncü taraflar: Ürün görselleri Supabase sunucularından yüklenir. "Satın Al" bağlantıları Shopier'e, iletişim bağlantıları WhatsApp'a yönlendirir; bu platformlarda kendi gizlilik ve çerez politikaları geçerlidir.\n\nKişisel verilerinizle ilgili ayrıntılı bilgi ve haklarınız için KVKK Aydınlatma Metni'ne bakınız.\n\nŞerh: ${LEGAL_DISCLAIMER_TR}`,
        en: "",
        de: "",
        ru: "",
        uk: "",
      },
    },
    {
      key: "legal.kullanim",
      value: {
        tr: `Kullanım Koşulları\n\nBu siteyi kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız.\n\nSitenin niteliği: Bu site, Manavgat Butik ürünlerini tanıtan bir vitrindir; sitede üyelik, sepet ve ödeme adımı yoktur. Satın alma işlemleri yalnızca Shopier platformu üzerinden gerçekleştirilir.\n\nFiyat ve stok bilgileri: Sitede gösterilen fiyat, stok ve ürün bilgileri bilgilendirme amaçlıdır ve bağlayıcı bir satış teklifi değildir; nihai fiyat ve stok durumu Shopier ödeme sayfasında görüntülenir. Bilgilerin güncelliği için özen gösterilir; olası yazım veya güncelleme farklarında Shopier ödeme sayfasındaki bilgi esas alınır.\n\nFikri mülkiyet: Sitedeki metin, görsel, logo ve tasarımların tüm hakları saklıdır; yazılı izin olmaksızın kopyalanamaz ve ticari amaçla kullanılamaz.\n\nSorumluluk: Sitenin kesintisiz veya hatasız çalışacağı garanti edilmez. Yönlendirilen üçüncü taraf platformların (Shopier, WhatsApp, harita servisleri) içerik ve işleyişinden ilgili platform sorumludur.\n\nDeğişiklik: Bu koşullar gerektiğinde güncellenebilir; güncel sürüm bu sayfada yayımlanır.\n\nUygulanacak hukuk: Türkiye Cumhuriyeti hukuku uygulanır. Tüketici işlemlerinden doğan uyuşmazlıklarda Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri görevlidir.\n\nŞerh: ${LEGAL_DISCLAIMER_TR}`,
        en: "",
        de: "",
        ru: "",
        uk: "",
      },
    },
    {
      key: "legal.satis",
      value: {
        tr: `Satış, Teslimat ve İade Bilgilendirmesi\n\nSatıcı: [İşletme unvanı / işletme sahibinin adı soyadı] ("Manavgat Butik")\nAdres: Kumköy Mah., Manavgat / Antalya · Telefon: +90 551 276 02 07 · E-posta: [iletişim e-posta adresi]\n\nSatış kanalı: Satış ve ödeme işlemleri Shopier güvenli ödeme platformunda gerçekleşir. Mesafeli satış sözleşmesi ve ön bilgilendirme formu, ödeme adımında Shopier tarafından sunulur ve onayınıza tabidir.\n\nFiyat: Fiyatlar Türk Lirası olup tüm vergiler dahildir. Kargo bedeli (varsa) ödeme sayfasında ayrıca gösterilir. Sitedeki fiyatlar bilgilendirme amaçlıdır; nihai fiyat ödeme sayfasındaki fiyattır.\n\nTeslimat: Ürünler, ödeme onayından sonra Shopier'de belirtilen süre içinde kargoya verilir; teslimat süresi her durumda yasal üst sınır olan 30 günü aşamaz.\n\nCayma hakkı: 6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca, ürünü teslim aldığınız tarihten itibaren 14 gün içinde gerekçe göstermeksizin cayma hakkınız vardır. Cayma bildirimini Shopier üzerinden veya yukarıdaki iletişim kanallarından yazılı olarak iletebilirsiniz. Bildirimden itibaren 10 gün içinde ürünü geri göndermeniz gerekir; ödediğiniz bedel, cayma bildiriminin bize ulaşmasından itibaren 14 gün içinde iade edilir.\n\nCayma hakkının istisnaları (Yönetmelik md. 15): Ambalaj, bant, mühür gibi koruyucu unsurları açılmış olup iadesi sağlık ve hijyen açısından uygun olmayan ürünlerde (iç giyim, küpe ve benzeri aksesuarlar) cayma hakkı kullanılamaz. Tüketicinin istekleri doğrultusunda kişiye özel hazırlanan ürünlerde de cayma hakkı bulunmaz. İade edilecek ürünlerin denenmemiş, etiketleri sökülmemiş ve yeniden satılabilir durumda olması gerekir.\n\nİade kargo bedeli: [SEÇİN: "İade kargo bedeli müşteriye aittir." VEYA "Anlaşmalı kargo firmasıyla yapılan iadelerde kargo bedeli tarafımızca karşılanır."]\n\nUyuşmazlık: Uyuşmazlık hâlinde, değerine göre Tüketici Hakem Heyetlerine veya Tüketici Mahkemelerine başvurabilirsiniz.\n\nŞerh: ${LEGAL_DISCLAIMER_TR}`,
        en: "",
        de: "",
        ru: "",
        uk: "",
      },
    },
  ];

  for (const entry of entries) {
    const { error } = await sb.from("site_content").upsert(entry, { onConflict: "key" });
    if (error) console.warn(`  site_content hata (${entry.key}):`, error.message);
    else console.log(`  + ${entry.key}`);
  }
}

async function main() {
  try {
    // Faz 4: çeviri trigger'larını seed boyunca sessize al (K4 döngü kilidi önlemi).
    // 0003_translation.sql uygulanmamışsa RPC yoktur; hata yoksayılır.
    await sb.rpc("disable_translation_triggers").then(
      () => console.log("Çeviri trigger'ları devre dışı bırakıldı."),
      () => console.log("(disable_translation_triggers RPC bulunamadı — atlanıyor)"),
    );

    await seedCategories();
    await seedFilters();
    await seedSortOptions();
    await seedStoreSettings();
    await seedProducts();
    await seedSiteContent();

    // Trigger'ları yeniden etkinleştir
    await sb.rpc("enable_translation_triggers").then(
      () => console.log("Çeviri trigger'ları yeniden etkinleştirildi."),
      () => {},
    );

    console.log("\nSeed tamamlandı.");
  } catch (err) {
    // Hata olsa da trigger'ları geri aç
    await sb.rpc("enable_translation_triggers").then(undefined, () => {});
    console.error("Seed hatası:", err);
    process.exit(1);
  }
}

main();
