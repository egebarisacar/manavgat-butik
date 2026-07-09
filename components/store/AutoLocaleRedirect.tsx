"use client";

// Faz 16 (16C) — Doğrudan bir dil sayfasına gelen ziyaretçiyi (ör. paylaşılan
// kanonik link .../tr) tarayıcı diline göre sessizce yönlendirir. null render
// — statik export uyumu (UI yok, yalnız useEffect yan etkisi).
//
// usePathname() KULLANILMAZ: routing.pathnames config'li kurulumda dinamik
// rotalarda ŞABLON döndürür ("/urun/[slug]", dolu hali değil) — ham
// window.location.pathname üzerinde locale segmenti swap edilir (gerçek slug
// korunur, Header'ın getPathname+useParams derlemesine gerek kalmaz).
import { useEffect } from "react";
import { readStoredLocalePref, localeFromLanguages } from "@/lib/geo-locale";

// Sekme başına en fazla bir otomatik hop — patolojik döngü sigortası.
const SESSION_GUARD_KEY = "mb_auto_redirected";

interface Props {
  currentLocale: string;
}

export function AutoLocaleRedirect({ currentLocale }: Props) {
  useEffect(() => {
    // TÜM storage erişimi try/catch (gizlilik modu vb. erişimi engelleyebilir).
    let alreadyRedirected = false;
    try {
      alreadyRedirected = sessionStorage.getItem(SESSION_GUARD_KEY) !== null;
    } catch {
      /* erişim hatası → bekçi yok say, akışa devam et */
    }
    if (alreadyRedirected) return;

    // Sinyal önceliği: switcher tercihi (mb_locale_pref) EN YÜKSEK — aksi halde
    // TR seçen Alman-tarayıcılı kullanıcı anında /de'ye geri sıçrar (bounce).
    const target =
      readStoredLocalePref() ?? localeFromLanguages(navigator.languages ?? [navigator.language]);
    if (!target || target === currentLocale) return;

    // basePath ELLE eklenir (`||` — CI boş string geçirir, `??` yakalamaz);
    // window.location router değildir, basePath'i OTOMATİK EKLEMEZ.
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    const rawPath = window.location.pathname;
    const path =
      basePath && rawPath.startsWith(basePath) ? rawPath.slice(basePath.length) : rawPath;
    // path daima "/<locale>/..." şeklinde başlar (Next yalnız geçerli locale
    // segmentinde bu layout'u render eder) → segments[1] locale'dir.
    const segments = path.split("/");
    if (segments.length > 1) segments[1] = target;
    const newPath = segments.join("/") || "/";

    try {
      sessionStorage.setItem(SESSION_GUARD_KEY, "1");
    } catch {
      /* erişim hatası → tek-atım garantisi zayıflar ama yönlendirme yine de olur */
    }

    window.location.replace(basePath + newPath + window.location.search);
  }, [currentLocale]);

  return null;
}
