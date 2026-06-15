"use client";

// Root page: redirect to default locale.
// 'use client' + useEffect is required for static export compatibility —
// next/navigation redirect() is a server-only primitive. (PLAN B11)
import { useEffect } from "react";
import { useRouter } from "next/navigation";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function RootPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace(`${basePath}/tr/`);
  }, [router]);
  return null;
}
