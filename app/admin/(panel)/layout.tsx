// Route group passthrough — tüm guard+UI mantığı app/admin/layout.tsx'te (G-1 fix dahil).
// Bu layout yalnız Next.js route group organizasyonu için var; çift navbar olmaması için
// children'ı doğrudan döndürür.
export default function PanelGroupPassthrough({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
