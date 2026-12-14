"use client";

import { useEffect, useState } from "react";
import { Check, Copy, MessageCircle, Send, Share2, X } from "lucide-react";
import type { BioProfile } from "@/lib/types/bio";
import { QrCodeSvg } from "@/components/bio/qr-code-svg";

interface ShareModalProps {
  open: boolean;
  slug: string;
  profile: BioProfile;
  onClose: () => void;
}

export function ShareModal({ open, slug, profile, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const pathSuffix = slug ? `/${slug}` : "";
  const displayUrl = `short.loftide.com${pathSuffix}`;
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${pathSuffix}`
      : `https://${displayUrl}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const shareText = encodeURIComponent(`Cek halaman ${profile.name} di ${shareUrl}`);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[420px] overflow-hidden rounded-t-3xl bg-white p-6 text-zinc-900 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="h-4 w-4 text-zinc-500" />
            <h2 id="share-modal-title" className="text-base font-bold">
              Bagikan Halaman
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition hover:bg-zinc-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-col items-center rounded-2xl border border-zinc-100 bg-zinc-50 p-5 text-center">
          <div className="rounded-2xl bg-white p-3 shadow-xs ring-1 ring-zinc-200/80">
            <QrCodeSvg value={shareUrl} size={136} />
          </div>
          <p className="mt-3 text-sm font-bold text-zinc-900">{profile.name}</p>
          <p className="font-mono text-xs text-zinc-500">{displayUrl}</p>
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-1.5 pl-3.5">
          <span className="flex-1 truncate font-mono text-xs text-zinc-700">
            {displayUrl}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-zinc-800"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Salin</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <a
            href={`https://wa.me/?text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 py-2.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50"
          >
            <MessageCircle className="h-4 w-4 text-emerald-600" />
            WhatsApp
          </a>
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(profile.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 py-2.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50"
          >
            <Send className="h-4 w-4 text-sky-600" />
            Telegram
          </a>
        </div>
      </div>
    </div>
  );
}
