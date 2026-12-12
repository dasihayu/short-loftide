"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  ShoppingBag,
  Star,
  X,
} from "lucide-react";
import type { ProductItem } from "@/lib/types/bio";
import { formatIDR, getDiscountPercent } from "@/lib/utils/format";

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const discount = getDiscountPercent(product.price, product.originalPrice);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90dvh] w-full max-w-[500px] flex-col overflow-hidden rounded-t-3xl bg-white text-zinc-900 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-3.5">
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-700">
            {product.category}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition hover:bg-zinc-200 hover:text-zinc-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-5 py-4">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-full w-full object-cover"
            />
            {product.stockLeft ? (
              <span className="absolute left-3 top-3 rounded-full bg-rose-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                Sisa {product.stockLeft} slot
              </span>
            ) : product.badge ? (
              <span className="absolute left-3 top-3 rounded-full bg-zinc-900/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                {product.badge}
              </span>
            ) : null}
          </div>

          <div className="mt-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              {product.rating ? (
                <span className="inline-flex items-center gap-1 font-semibold text-zinc-800">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {product.rating.toFixed(1)}
                </span>
              ) : null}
              {product.soldCount ? (
                <span>• {product.soldCount.toLocaleString("id-ID")} terjual</span>
              ) : null}
            </div>

            <h2
              id="product-modal-title"
              className="mt-1.5 text-lg font-bold leading-snug text-zinc-950"
            >
              {product.title}
            </h2>

            <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
              <span className="text-2xl font-extrabold tracking-tight text-emerald-700">
                {product.isFree ? "Gratis" : formatIDR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price ? (
                <span className="text-sm text-zinc-400 line-through">
                  {formatIDR(product.originalPrice)}
                </span>
              ) : null}
              {discount ? (
                <span className="rounded-md bg-rose-50 px-2 py-0.5 text-xs font-bold text-rose-600">
                  Hemat {discount}%
                </span>
              ) : null}
            </div>

            <p className="mt-3.5 text-sm leading-relaxed text-zinc-600">
              {product.description}
            </p>

            {product.highlights.length > 0 ? (
              <div className="mt-4 rounded-2xl border border-zinc-100 bg-zinc-50/80 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Yang kamu dapatkan
                </p>
                <ul className="mt-2.5 space-y-2">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        {/* Sticky bottom checkout bar (Lynk.id style) */}
        <div className="flex items-center gap-2.5 border-t border-zinc-100 bg-white px-5 py-3.5">
          {product.whatsappUrl ? (
            <a
              href={product.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat penjual via WhatsApp"
              className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-emerald-700 transition hover:bg-emerald-50"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          ) : null}
          <Link
            href={`/buy/${product.slug}`}
            onClick={onClose}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>{product.isFree ? "Akses Gratis Sekarang" : "Beli Sekarang"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
