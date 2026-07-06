# planning_and_coding.md — Planlama (Opus) ve Kodlama (Sonnet) Kuralları

> Amaç: planlama oturumlarının (Opus) yüksek kaliteli, küçük-adımlı, doğrulanabilir planlar üretmesi; build oturumlarının (Sonnet) bu planları hatasız, kanıtlı ve kapsam disiplini içinde uygulaması. Bu dosya iki-oturum modelinin (CLAUDE.md "İş Akışı") uygulama rehberidir. Kaynaklar en altta.

---

## 1. Planlama Oturumu Kuralları (Opus)

### 1.1 Önce keşfet, sonra planla — asla doğrudan çözüme atlama

- Plana başlamadan ilgili dosyaları OKU (kod, migration, test, config). Varsayım yazmak yasak: "muhtemelen X'tedir" yerine dosyayı açıp satırı göster.
- Kütüphane davranışını ezberden yazma: Next/Tailwind/next-intl davranışı `node_modules/next/dist/docs/` veya paketin kendi kaynağı/tipiyle doğrulanır. Eğitim verisindeki kalıplar bu repoda çoğu kez YANLIŞTIR (bkz. AGENTS.md stack tuzakları).
- Canlı davranış iddiası varsa kanıtla: `curl` ile canlı URL durum kodu, `supabase migration list --linked`, anon SELECT çıktısı. (Örnek ders, 2026-07-06: `/en/about` canlıda 404'tü — kod okumak yetmedi, curl kanıtı kökü buldu.)
- Belirsizlik varsa KULLANICIYA SOR: plan yazmadan önce zor kararları (kapsam, öncelik, geri dönüşü zor seçimler) soru listesi olarak sun. Kullanıcıyı mülakat et; bariz soruları değil, düşünülmemiş kenar durumları sor.

### 1.2 Sakin ve derin düşün — acele etme

- Plan tek geçişte yazılmaz: önce sınırları ve riskleri listele (statik export, RLS, basePath, çeviri kilidi...), sonra adımları yaz, sonra planı KENDİ kontrol listesinle (1.5) yeniden oku.
- İlk akla gelen çözüm genellikle eksiktir. En az bir alternatifi değerlendir ve neden seçilmediğini "Planlanmayanlar (bilinçli)" bölümüne yaz — bu bölüm zorunludur.
- Hedef hız değil kalite: bir planın iyi olduğunun ölçüsü, Sonnet'in soru sormadan ve hata yapmadan uygulayabilmesidir.

### 1.3 Adım formatı (DETAYLI PLAN kuralının şablonu)

Planlar çok sayıda KÜÇÜK, TEK-EYLEMLİ adımdan oluşur. Her adım şu şablonla yazılır:

```
NX.Y — <kısa başlık>
Dosya:     <tam yol> (yeni/degisecek)
Eylem:     <tam olarak ne yapılacak — fonksiyon/satır/SQL düzeyinde>
Gerekçe:   <neden — hangi kural/bug/hedef>
Doğrulama: <koşulacak komut + BEKLENEN çıktı (pass/fail üreten)>
```

- "İlgili dosyaları güncelle", "gerekli düzeltmeleri yap" gibi belirsiz ifadeler YASAK. Taşıma/silmede dosyalar tek tek listelenir.
- Bir adım bir oturuşta bitmeyecek kadar büyükse böl. İdeal adım: tek mantıksal değişiklik + tek doğrulama komutu.
- Sıralama bağımlılıkları açıkça yazılır ("N3, N2'deki migration push edilmeden koşulamaz").

### 1.4 Kabul kriterleri = koşulabilir kontroller

- Her fazın kabul kriteri Sonnet'in KENDİ koşabileceği, geçti/kaldı üreten bir kontrol olmalı: test, build çıkış kodu, grep kanıtı, curl durum kodu, ekran görüntüsü karşılaştırması.
- "Doğru görünüyor" bir kabul kriteri değildir. Kontrol yoksa önce kontrolü (test/script) plana ekle — doğrulanamayan iş plana girmez.
- Yerel testin YAKALAYAMAYACAĞI sınıfları işaretle (basePath, canlı DB, Edge Function) ve bunlar için deploy-sonrası adım yaz (`sh SMOKE_PROD.sh`, tarayıcı kontrolü).

### 1.5 Plan kalite kontrol listesi (yayınlamadan önce)

- [ ] Her adımda dosya + eylem + gerekçe + doğrulama var mı?
- [ ] Kabul kriterleri pass/fail üretiyor mu?
- [ ] Geriye uyum düşünüldü mü? (yeni kolon → `select("*")` + sanitize; DEFAULT parite; migration'sız DB'de vitrin kırılmaz)
- [ ] Statik host kısıtları kontrol edildi mi? (middleware yok; dil-başına path yok; basePath çift yüzü; cookies/searchParams yok)
- [ ] Güvenlik değişmezleri korunuyor mu? (anon salt-okuma, is_editor, whitelist token, sır yalnız Edge)
- [ ] "Planlanmayanlar (bilinçli)" bölümü var mı?
- [ ] Kullanıcı adımları (yetki sınırı: db push, deploy, secret) ayrı ve açık mı?
- [ ] Builder başlatma komutu yazıldı mı? (BUILDER KOMUTU KURALI)

---

## 2. Sonnet Build Prompt'u Nasıl Yazılır

### 2.1 Kendine yeten (self-contained) prompt

Prompt, o sohbette başka hiçbir şey bilinmeden uygulanabilir olmalı: hangi dosyalar, hangi sıra, hangi değişmezler, hangi kanıtlar. En işe yarayan spec'ler dosya ve arayüz adlarını verir, kapsam dışını söyler ve uçtan uca doğrulama adımıyla biter.

Şablon:

```
PLAN.md'yi oku. Faz X'i (Bölüm Y) spec'e BİREBİR uygula, şu sırayla: <alt fazlar>.

İlerleme listesini yanıtına kopyala ve her adımda işaretle:
- [ ] X.1 <adım>
- [ ] X.2 <adım>
...

DEĞİŞMEZLER: <o faza dokunan 3-7 kural — hepsini değil, İLGİLİ olanları yaz>.
KAPSAM DIŞI: <dokunulmayacak dosya/özellikler>. İstenmeyen refactor/özellik ekleme YASAK.
DOĞRULAMA: her mantıksal birimden sonra `npx tsc --noEmit`; kapanışta `sh TEST_P.sh`
yeşil + <faza özgü kanıt komutu ve beklenen çıktı>.
DÜRÜSTLÜK: kutu yalnız kanıtla işaretlenir; kanıt CODE_PROGRESS.md'ye; yapılamayan
"YAPILAMADI + neden". Bitişte PLAN kutuları + CODE_PROGRESS + CONTEXT §8/§9 güncelle.
```

### 2.2 Spesifiklik örnekleri (kötü → iyi)

| Kötü                    | İyi                                                                                                                              |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| "foo.py için test ekle" | "foo.py'ye kullanıcı çıkış yapmışken senaryosunu kapsayan test yaz; mock kullanma; `sh TEST_P.sh` ile koş"                       |
| "login bug'ını düzelt"  | "Belirti: oturum zaman aşımından sonra login düşüyor. Muhtemel yer: src/auth/ token refresh. Önce düşen testi yaz, sonra düzelt" |
| "takvim widget'ı ekle"  | "Mevcut widget desenini incele (HotDogWidget.php iyi örnek); aynı deseni izleyerek yeni kütüphane EKLEMEDEN takvim widget'ı yaz" |
| "build kırık, düzelt"   | "Build şu hatayla düşüyor: <hata>. Kök nedeni düzelt (hatayı bastırma), sonra build'in geçtiğini kanıtla"                        |

### 2.3 Prompt yazım kuralları

- **Emir kipi + tek yorumlu cümle:** "X yap" > "genelde X tercih edilir". Muğlaklık uyumu düşürür.
- **Vurgu enflasyonundan kaçın:** her cümleyi BÜYÜK HARF/MUST yapma; vurgu yalnız gerçekten kritik 2-3 kurala. Kural + kısa "neden" ver ki model öngörülmemiş durumlara genelleyebilsin.
- **Doğrulamayı prompt'un içine göm:** "yaptıktan sonra şu komutu koş, şu çıktıyı bekle, geçmezse düzelt-tekrarla". Kendi işini kontrol edebilen oturum, izlenmesi gereken oturumdan iyidir.
- **Kanıt iste, iddia değil:** "testler geçti" cümlesi değil, test çıktısı/komut sonucu istenir.
- **Kapsam kilidi:** "yalnız istenen değişiklik; ekstra özellik, temizlik refactor'ı, iyileştirme YOK" satırı her prompt'ta bulunur (aşırı mühendislik ana hata sınıfıdır).
- **İlgili tuzakları hatırlat:** SKILL.md Builder Tuzak Listesi'nden o faza dokunan maddeleri (numarayla) prompt'a koy; tamamını kopyalama.

### 2.4 Oturum hijyeni

- Faz başına bir sohbet. Araştırma/keşif gürültüsü büyükse ayrı oturumda/subagent'ta yapılır; build sohbeti temiz kalır.
- Aynı hatada İKİ başarısız düzeltmeden sonra: durdur, öğrenileni içeren daha iyi bir prompt'la TEMİZ oturum aç. Birikmiş yanlış denemelerle dolu bağlam, temiz bağlam + iyi prompt'tan her zaman kötüdür.
- Uzun oturumda bağlam doldukça kalite düşer; kritik kararlar ve değişen dosya listesi CODE_PROGRESS'e yazılır ki sonraki oturum devralabilsin.

---

## 3. Kod Yazarken Kalite Döngüsü (her build oturumu)

1. **Küçük adım + anında kanıt:** her mantıksal birimden sonra `npx tsc --noEmit`; UI değişiminde statik export/grep kanıtı.
2. **Kendi işini doğrula:** koşulabilir kontrol varsa (test, build, curl) SEN koş; sonucu bekleyip düzelt-tekrarla döngüsü kur. Kontrol yoksa önce kontrolü yaz.
3. **Bitirmeden bağımsız inceleme:** diff'i PLAN'a karşı ayrı bir inceleme turu/subagent ile kontrol ettir ("her gereksinim uygulandı mı, kapsam dışına taşan değişiklik var mı; yalnız doğruluk bulguları, stil değil"). Yüksek-riskli değişikliklerde (RLS, çeviri pipeline, Edge Function) bu ZORUNLUDUR (CLAUDE.md kural 7).
4. **Hata ayıklarken tek değişken:** aynı anda tek şeyi değiştir, sonucu ölç; kök neden bulunmadan semptom bastırma (hata yutma, test silme) yasak.
5. **Kapanış DoD:** `sh TEST_P.sh` yeşil (tsc+eslint+prettier+CHECK_RULES+messages-audit+Playwright) + Studio değiştiyse `npm run check && npm run build` + kayıt dosyaları güncel.

---

## 4. Bu Dosyanın Bakımı

- Yeni bir hata sınıfı yaşandığında: kısa kuralı SKILL.md Builder Tuzak Listesi'ne (mekanik/tekrarlanabilir ise CHECK_RULES.sh'a), planlama/prompt dersini bu dosyaya ekle.
- Kural işe yaramıyorsa dosya büyük ihtimalle fazla uzundur: acımasızca buda. "Bu satırı silersem Sonnet hata yapar mı?" — hayırsa sil.
- LLM'e bu dosyayı toptan yeniden yazdırma; hedefli edit'le güncelle (büyük .md disiplini).

## Kaynaklar

- Anthropic, Claude Code Best Practices: https://code.claude.com/docs/en/best-practices (keşfet-planla-uygula-commit; doğrulama araçları; spesifik prompt; iki-düzeltme kuralı; bağlam yönetimi; adversarial review)
- GitHub Blog, "How to write a great agents.md" (2.500+ repo analizi): https://github.blog/ai-and-ml/github-copilot/how-to-write-a-great-agents-md-lessons-from-over-2500-repositories/ (komutlar önce; üç seviyeli sınırlar; gerçek örnek > açıklama)
- agents.md açık formatı: https://agents.md/
- Anthropic, Skill Authoring Best Practices: https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices (kısalık; checklist/feedback-loop desenleri; tutarlı terminoloji; vurgu enflasyonu uyarısı)
- Anthropic, Effective Context Engineering for AI Agents: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
