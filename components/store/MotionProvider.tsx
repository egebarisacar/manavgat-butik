"use client";

import { MotionConfig } from "framer-motion";

// Studio'daki "animasyon" anahtarı kapalıysa framer-motion animasyonları
// kısılır (reducedMotion="always": transform animasyonları durur; opaklık
// geçişleri erişilebilirlik gereği korunur — içerik asla gizli kalmaz).
// Açıkken kullanıcının işletim sistemi tercihi (prefers-reduced-motion) geçerlidir.
export function MotionProvider({
  reduced,
  children,
}: {
  reduced: boolean;
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion={reduced ? "always" : "user"}>{children}</MotionConfig>;
}
