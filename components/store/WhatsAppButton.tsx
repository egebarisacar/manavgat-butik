"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useTranslations } from "next-intl";
import { MessageCircle, X, Send } from "lucide-react";

interface Props {
  whatsappNumber: string;
}

const MIN_W = 280;
const MAX_W = 480;
const MIN_H = 360;
const MAX_H = 640;
const LS_KEY = "wa-widget-size";

function clamp(val: number, min: number, max: number) {
  return Math.min(Math.max(val, min), max);
}

function isMobile() {
  return typeof window !== "undefined" && window.innerWidth <= 768;
}

// Safe lazy initializer — only runs client-side (useState lazy init is never called on server).
// Using typeof window guard as belt-and-suspenders for Next.js SSR safety.
function loadSize(): { w: number; h: number } {
  try {
    if (typeof window === "undefined") return { w: 320, h: 400 };
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { w?: unknown; h?: unknown };
      if (typeof parsed.w === "number" && typeof parsed.h === "number") {
        return { w: clamp(parsed.w, MIN_W, MAX_W), h: clamp(parsed.h, MIN_H, MAX_H) };
      }
    }
  } catch {
    /* ignore */
  }
  return { w: 320, h: 400 };
}

export function WhatsAppButton({ whatsappNumber }: Props) {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  // Lazy initializer reads localStorage once on mount — avoids setState inside useEffect
  const [size, setSize] = useState<{ w: number; h: number }>(loadSize);
  const inputRef = useRef<HTMLInputElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const cleaned = whatsappNumber.replace(/\D/g, "");

  // Persist size changes
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(size));
    } catch {
      /* ignore */
    }
  }, [size]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open]);

  // Focus input when card opens
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  // Resize drag logic
  const startResize = useCallback(
    (e: React.MouseEvent, dir: "left" | "top" | "corner") => {
      if (isMobile()) return;
      e.preventDefault();
      e.stopPropagation();

      const startX = e.clientX;
      const startY = e.clientY;
      const startW = size.w;
      const startH = size.h;

      function onMove(ev: MouseEvent) {
        const dx = startX - ev.clientX; // left handle: moving mouse left = wider
        const dy = startY - ev.clientY; // top handle: moving mouse up = taller

        setSize((prev) => ({
          w: dir === "left" || dir === "corner" ? clamp(startW + dx, MIN_W, MAX_W) : prev.w,
          h: dir === "top" || dir === "corner" ? clamp(startH + dy, MIN_H, MAX_H) : prev.h,
        }));
      }

      function onUp() {
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
      }

      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    },
    [size],
  );

  function handleSend() {
    const text = message.trim() || t("whatsapp.preset");
    window.open(
      `https://wa.me/${cleaned}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setMessage("");
    setOpen(false);
  }

  const mobile = isMobile();

  return (
    <div className="fixed right-4 bottom-6 z-50 flex flex-col items-end gap-3" ref={cardRef}>
      {/* Mini chat card */}
      {open && (
        <div
          className="bg-bone border-sand relative flex flex-col border shadow-lg"
          style={{ width: size.w, height: size.h }}
        >
          {/* Top resize handle */}
          {!mobile && (
            <div
              onMouseDown={(e) => startResize(e, "top")}
              className="hover:bg-clay/20 absolute top-0 right-0 left-4 h-1.5 cursor-n-resize transition-colors"
              style={{ zIndex: 10 }}
            />
          )}

          {/* Left resize handle */}
          {!mobile && (
            <div
              onMouseDown={(e) => startResize(e, "left")}
              className="hover:bg-clay/20 absolute top-4 bottom-0 left-0 w-1.5 cursor-w-resize transition-colors"
              style={{ zIndex: 10 }}
            />
          )}

          {/* Top-left corner resize handle */}
          {!mobile && (
            <div
              onMouseDown={(e) => startResize(e, "corner")}
              className="absolute top-0 left-0 h-4 w-4 cursor-nw-resize"
              style={{ zIndex: 11 }}
            />
          )}

          {/* Header strip */}
          <div className="bg-ink text-bone flex shrink-0 items-center justify-between px-4 py-3">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase">{t("whatsapp.title")}</p>
              <p className="text-bone/50 mt-0.5 text-[10px]">{t("whatsapp.reply")}</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Kapat"
              className="text-bone/50 hover:text-bone transition-colors"
            >
              <X size={14} />
            </button>
          </div>

          {/* Greeting bubble */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            <div className="bg-linen border-sand/60 text-charcoal border px-4 py-3 text-sm leading-relaxed">
              {t("whatsapp.greeting")}
            </div>
          </div>

          {/* Input row */}
          <div className="border-sand/60 flex shrink-0 gap-2 border-t px-3 py-3">
            <input
              ref={inputRef}
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
              placeholder={t("whatsapp.placeholder")}
              className="bg-linen border-sand text-ink focus:border-clay placeholder:text-taupe/60 min-w-0 flex-1 border px-3 py-2 text-sm focus:outline-none"
            />
            <button
              onClick={handleSend}
              data-umami-event="whatsapp-tiklama"
              aria-label={t("whatsapp.send")}
              className="bg-ink text-bone hover:bg-charcoal shrink-0 p-2.5 transition-colors"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="WhatsApp"
        data-umami-event="whatsapp-tiklama"
        className="bg-ink text-bone hover:bg-charcoal p-3.5 shadow-lg transition-colors"
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </button>
    </div>
  );
}
