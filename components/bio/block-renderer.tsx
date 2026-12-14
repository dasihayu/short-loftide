"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  ChevronDown,
  Code2,
  Coffee,
  Copy,
  Laptop,
  Link2,
  Mail,
  MapPin,
  Play,
  ShoppingBag,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import type {
  BioBlock,
  FaqBlock,
  LinkBlock,
  NewsletterBlock,
  ProductItem,
  ThemeConfig,
} from "@/lib/types/bio";
import {
  formatIDR,
  getDiscountPercent,
  isInternalHref,
} from "@/lib/utils/format";

interface BlockRendererProps {
  blocks: BioBlock[];
  theme: ThemeConfig;
  sourceSlug?: string;
  onSelectProduct: (product: ProductItem) => void;
}

function getLinkIcon(name?: string) {
  const cls = "h-[18px] w-[18px]";
  switch (name) {
    case "sparkles":
      return <Sparkles className={cls} />;
    case "shopping-bag":
      return <ShoppingBag className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "coffee":
      return <Coffee className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "briefcase":
      return <Briefcase className={cls} />;
    case "book-open":
      return <BookOpen className={cls} />;
    case "laptop":
      return <Laptop className={cls} />;
    case "map-pin":
      return <MapPin className={cls} />;
    case "calendar":
      return <Calendar className={cls} />;
    default:
      return <Link2 className={cls} />;
  }
}

function LinkCard({
  block,
  theme,
}: {
  block: LinkBlock;
  theme: ThemeConfig;
}) {
  const [copied, setCopied] = useState(false);
  const internal = isInternalHref(block.url);
  const isGlass = theme.buttonStyle === "glass";

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const targetUrl =
      internal && typeof window !== "undefined"
        ? `${window.location.origin}${block.url}`
        : block.url;
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const innerContent = (
    <div
      className={`bio-card group relative flex items-center gap-3.5 px-4 py-3.5 transition-all duration-200 ${
        isGlass ? "backdrop-blur-md" : ""
      }`}
      style={{
        backgroundColor: block.highlight
          ? "var(--bio-accent)"
          : "var(--bio-card-bg)",
        color: block.highlight ? "var(--bio-accent-text)" : "var(--bio-card-text)",
        border: `var(--bio-border-width) solid ${
          block.highlight && theme.buttonStyle !== "brutalist"
            ? "transparent"
            : "var(--bio-card-border)"
        }`,
        borderRadius: "var(--bio-radius-btn)",
        boxShadow: "var(--bio-shadow)",
      }}
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105"
        style={{
          backgroundColor: block.highlight
            ? "rgba(255,255,255,0.18)"
            : "var(--bio-badge-bg)",
          color: block.highlight ? "var(--bio-accent-text)" : "var(--bio-badge-text)",
        }}
      >
        {getLinkIcon(block.icon)}
      </div>

      <div className="min-w-0 flex-1 text-left">
        <div className="flex items-center gap-2">
          <span className="truncate text-[14px] font-semibold leading-snug">
            {block.title}
          </span>
          {block.badge ? (
            <span
              className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
              style={{
                backgroundColor: block.highlight
                  ? "rgba(255,255,255,0.22)"
                  : "var(--bio-badge-bg)",
                color: block.highlight
                  ? "var(--bio-accent-text)"
                  : "var(--bio-badge-text)",
              }}
            >
              {block.badge}
            </span>
          ) : null}
        </div>
        {block.subtitle ? (
          <p
            className="mt-0.5 truncate text-xs"
            style={{
              color: block.highlight
                ? "var(--bio-accent-text)"
                : "var(--bio-card-muted)",
              opacity: block.highlight ? 0.85 : 1,
            }}
          >
            {block.subtitle}
          </p>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          type="button"
          onClick={handleCopyLink}
          aria-label={`Salin tautan ${block.title}`}
          title="Salin tautan"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full opacity-60 transition hover:opacity-100"
          style={{
            backgroundColor: block.highlight
              ? "rgba(255,255,255,0.14)"
              : "transparent",
          }}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        </button>
        <ArrowUpRight className="h-4 w-4 opacity-70 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </div>
  );

  if (internal) {
    return (
      <Link href={block.url} className="block focus:outline-none">
        {innerContent}
      </Link>
    );
  }

  return (
    <a
      href={block.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block focus:outline-none"
    >
      {innerContent}
    </a>
  );
}

function NewsletterCard({
  block,
  theme,
  sourceSlug,
}: {
  block: NewsletterBlock;
  theme: ThemeConfig;
  sourceSlug?: string;
}) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const isGlass = theme.buttonStyle === "glass";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || submitting) return;

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          source_slug: sourceSlug || "home",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json?.message || "Gagal mendaftarkan email.");
      }
      setSubmitted(true);
      setEmail("");
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Gagal mendaftarkan email."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`p-5 ${isGlass ? "backdrop-blur-md" : ""}`}
      style={{
        backgroundColor: "var(--bio-card-bg)",
        color: "var(--bio-card-text)",
        border: `var(--bio-border-width) solid var(--bio-card-border)`,
        borderRadius: "var(--bio-radius-card)",
        boxShadow: "var(--bio-shadow)",
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
          style={{
            backgroundColor: "var(--bio-badge-bg)",
            color: "var(--bio-badge-text)",
          }}
        >
          <Mail className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h3 className="text-[15px] font-bold leading-snug">{block.title}</h3>
          <p
            className="mt-1 text-xs leading-relaxed"
            style={{ color: "var(--bio-card-muted)" }}
          >
            {block.description}
          </p>
        </div>
      </div>

      {submitted ? (
        <div
          className="mt-4 flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold"
          style={{
            backgroundColor: "var(--bio-badge-bg)",
            color: "var(--bio-badge-text)",
          }}
        >
          <Check className="h-4 w-4 shrink-0" />
          <span>{block.successMessage ?? "Berhasil berlangganan!"}</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={block.placeholder ?? "Masukkan email kamu..."}
            aria-label="Alamat email"
            className="h-12 w-full rounded-xl border px-4 text-sm outline-none transition sm:flex-1"
            style={{
              backgroundColor:
                theme.mode === "dark" ? "rgba(0,0,0,0.28)" : "rgba(0,0,0,0.03)",
              borderColor: "var(--bio-card-border)",
              color: "var(--bio-card-text)",
            }}
          />
          <button
            type="submit"
            disabled={submitting}
            className="h-12 w-full shrink-0 cursor-pointer px-6 text-sm font-bold transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
            style={{
              backgroundColor: "var(--bio-accent)",
              color: "var(--bio-accent-text)",
              borderRadius: "12px",
            }}
          >
            {submitting ? "Mengirim..." : block.buttonLabel ?? "Gabung"}
          </button>
        </form>
      )}
      {errorMsg ? (
        <p className="mt-2 text-xs font-medium text-rose-500">{errorMsg}</p>
      ) : null}
    </div>
  );
}

function FaqAccordion({ block, theme }: { block: FaqBlock; theme: ThemeConfig }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isGlass = theme.buttonStyle === "glass";

  return (
    <div className="space-y-2">
      {block.title ? (
        <h2
          className="px-1 text-xs font-bold uppercase tracking-wider"
          style={{ color: "var(--bio-muted)" }}
        >
          {block.title}
        </h2>
      ) : null}
      <div className="space-y-2">
        {block.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className={`overflow-hidden transition ${isGlass ? "backdrop-blur-md" : ""}`}
              style={{
                backgroundColor: "var(--bio-card-bg)",
                color: "var(--bio-card-text)",
                border: `var(--bio-border-width) solid var(--bio-card-border)`,
                borderRadius: "var(--bio-radius-card)",
                boxShadow: "var(--bio-shadow)",
              }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen ? (
                <div
                  className="border-t px-4 pb-4 pt-2.5 text-xs leading-relaxed"
                  style={{
                    borderColor: "var(--bio-card-border)",
                    color: "var(--bio-card-muted)",
                  }}
                >
                  {item.answer}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BlockRenderer({
  blocks,
  theme,
  sourceSlug,
  onSelectProduct,
}: BlockRendererProps) {
  const isGlass = theme.buttonStyle === "glass";

  return (
    <div className="space-y-3.5">
      {blocks.map((block) => {
        switch (block.type) {
          case "section_header":
            return (
              <div
                key={block.id}
                className={`pt-3 ${
                  block.align === "center" ? "text-center" : "px-1 text-left"
                }`}
              >
                <h2
                  className="text-[15px] font-bold tracking-tight"
                  style={{ color: "var(--bio-text)" }}
                >
                  {block.title}
                </h2>
                {block.subtitle ? (
                  <p
                    className="mt-0.5 text-xs"
                    style={{ color: "var(--bio-muted)" }}
                  >
                    {block.subtitle}
                  </p>
                ) : null}
              </div>
            );

          case "divider":
            return (
              <div key={block.id} className="flex items-center gap-3 py-2">
                <div
                  className="h-px flex-1"
                  style={{ backgroundColor: "var(--bio-card-border)" }}
                />
                {block.label ? (
                  <span
                    className="text-[11px] font-semibold uppercase tracking-wider"
                    style={{ color: "var(--bio-muted)" }}
                  >
                    {block.label}
                  </span>
                ) : null}
                <div
                  className="h-px flex-1"
                  style={{ backgroundColor: "var(--bio-card-border)" }}
                />
              </div>
            );

          case "announcement": {
            const cardBody = (
              <div
                className={`relative overflow-hidden p-4 ${
                  isGlass ? "backdrop-blur-md" : ""
                }`}
                style={{
                  backgroundColor: "var(--bio-card-bg)",
                  color: "var(--bio-card-text)",
                  border: `var(--bio-border-width) solid var(--bio-card-border)`,
                  borderRadius: "var(--bio-radius-card)",
                  boxShadow: "var(--bio-shadow)",
                }}
              >
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-1.5"
                  style={{ backgroundColor: "var(--bio-accent)" }}
                />
                <div className="pl-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {block.eyebrow ? (
                      <span
                        className="text-[10px] font-extrabold uppercase tracking-widest"
                        style={{ color: "var(--bio-accent)" }}
                      >
                        {block.eyebrow}
                      </span>
                    ) : null}
                    {block.tag ? (
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-bold"
                        style={{
                          backgroundColor: "var(--bio-badge-bg)",
                          color: "var(--bio-badge-text)",
                        }}
                      >
                        {block.tag}
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold leading-snug">
                    {block.title}
                  </h3>
                  {block.description ? (
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: "var(--bio-card-muted)" }}
                    >
                      {block.description}
                    </p>
                  ) : null}
                  {block.ctaLabel && block.url ? (
                    <span
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold"
                      style={{ color: "var(--bio-accent)" }}
                    >
                      {block.ctaLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  ) : null}
                </div>
              </div>
            );

            if (block.url) {
              return isInternalHref(block.url) ? (
                <Link key={block.id} href={block.url} className="bio-card block">
                  {cardBody}
                </Link>
              ) : (
                <a
                  key={block.id}
                  href={block.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bio-card block"
                >
                  {cardBody}
                </a>
              );
            }
            return <div key={block.id}>{cardBody}</div>;
          }

          case "featured_link": {
            const internal = isInternalHref(block.url);
            const content = (
              <div
                className={`bio-card group overflow-hidden ${
                  isGlass ? "backdrop-blur-md" : ""
                }`}
                style={{
                  backgroundColor: "var(--bio-card-bg)",
                  color: "var(--bio-card-text)",
                  border: `var(--bio-border-width) solid var(--bio-card-border)`,
                  borderRadius: "var(--bio-radius-card)",
                  boxShadow: "var(--bio-shadow)",
                }}
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={block.image}
                    alt={block.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {block.badge ? (
                    <span
                      className="absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-bold shadow-xs"
                      style={{
                        backgroundColor: "var(--bio-accent)",
                        color: "var(--bio-accent-text)",
                      }}
                    >
                      {block.badge}
                    </span>
                  ) : null}
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold leading-snug">
                      {block.title}
                    </h3>
                    {block.subtitle ? (
                      <p
                        className="mt-1 text-xs leading-relaxed"
                        style={{ color: "var(--bio-card-muted)" }}
                      >
                        {block.subtitle}
                      </p>
                    ) : null}
                  </div>
                  <span
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5"
                    style={{
                      backgroundColor: "var(--bio-badge-bg)",
                      color: "var(--bio-badge-text)",
                    }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            );

            return internal ? (
              <Link key={block.id} href={block.url} className="block">
                {content}
              </Link>
            ) : (
              <a
                key={block.id}
                href={block.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {content}
              </a>
            );
          }

          case "link":
            return <LinkCard key={block.id} block={block} theme={theme} />;

          case "product_list":
            return (
              <div key={block.id} className="space-y-3">
                {block.items.map((product) => {
                  const discount = getDiscountPercent(
                    product.price,
                    product.originalPrice
                  );
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className={`bio-card group flex w-full cursor-pointer items-center gap-3.5 p-3 text-left ${
                        isGlass ? "backdrop-blur-md" : ""
                      }`}
                      style={{
                        backgroundColor: "var(--bio-card-bg)",
                        color: "var(--bio-card-text)",
                        border: `var(--bio-border-width) solid var(--bio-card-border)`,
                        borderRadius: "var(--bio-radius-card)",
                        boxShadow: "var(--bio-shadow)",
                      }}
                    >
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-zinc-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.thumbnail}
                          alt={product.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        {product.stockLeft ? (
                          <span className="absolute bottom-1 left-1 rounded-md bg-rose-600 px-1.5 py-0.5 text-[9px] font-bold text-white">
                            Sisa {product.stockLeft}
                          </span>
                        ) : null}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="rounded-md px-1.5 py-0.5 text-[10px] font-semibold"
                            style={{
                              backgroundColor: "var(--bio-badge-bg)",
                              color: "var(--bio-badge-text)",
                            }}
                          >
                            {product.badge ?? product.category}
                          </span>
                          {product.rating ? (
                            <span
                              className="inline-flex items-center gap-0.5 text-[11px] font-medium"
                              style={{ color: "var(--bio-card-muted)" }}
                            >
                              <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                              {product.rating.toFixed(1)}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug">
                          {product.title}
                        </h3>

                        <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
                          <span
                            className="text-sm font-extrabold"
                            style={{ color: "var(--bio-accent)" }}
                          >
                            {product.isFree ? "Gratis" : formatIDR(product.price)}
                          </span>
                          {product.originalPrice &&
                          product.originalPrice > product.price ? (
                            <span
                              className="text-[11px] line-through opacity-65"
                              style={{ color: "var(--bio-card-muted)" }}
                            >
                              {formatIDR(product.originalPrice)}
                            </span>
                          ) : null}
                          {discount ? (
                            <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-[10px] font-bold text-rose-500">
                              -{discount}%
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            );

          case "product_grid":
            return (
              <div key={block.id} className="grid grid-cols-2 gap-3">
                {block.items.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className={`bio-card group flex cursor-pointer flex-col overflow-hidden text-left ${
                      isGlass ? "backdrop-blur-md" : ""
                    }`}
                    style={{
                      backgroundColor: "var(--bio-card-bg)",
                      color: "var(--bio-card-text)",
                      border: `var(--bio-border-width) solid var(--bio-card-border)`,
                      borderRadius: "var(--bio-radius-card)",
                      boxShadow: "var(--bio-shadow)",
                    }}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      {product.stockLeft ? (
                        <span className="absolute left-2 top-2 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                          Sisa {product.stockLeft}
                        </span>
                      ) : product.badge ? (
                        <span className="absolute left-2 top-2 rounded-full bg-zinc-950/80 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                          {product.badge}
                        </span>
                      ) : null}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-3">
                      <div>
                        <p
                          className="text-[10px] font-semibold uppercase tracking-wide"
                          style={{ color: "var(--bio-card-muted)" }}
                        >
                          {product.category}
                        </p>
                        <h3 className="mt-1 line-clamp-2 text-[13px] font-bold leading-snug">
                          {product.title}
                        </h3>
                      </div>

                      <div className="mt-2.5">
                        <div className="flex flex-wrap items-baseline gap-1.5">
                          <span
                            className="text-sm font-extrabold"
                            style={{ color: "var(--bio-accent)" }}
                          >
                            {product.isFree ? "Gratis" : formatIDR(product.price)}
                          </span>
                          {product.originalPrice &&
                          product.originalPrice > product.price ? (
                            <span
                              className="text-[11px] line-through opacity-65"
                              style={{ color: "var(--bio-card-muted)" }}
                            >
                              {formatIDR(product.originalPrice)}
                            </span>
                          ) : null}
                        </div>
                        {product.soldCount ? (
                          <p
                            className="mt-1 text-[11px]"
                            style={{ color: "var(--bio-card-muted)" }}
                          >
                            {product.soldCount.toLocaleString("id-ID")} terjual
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            );

          case "video_embed":
            return (
              <a
                key={block.id}
                href={block.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`bio-card group block overflow-hidden ${
                  isGlass ? "backdrop-blur-md" : ""
                }`}
                style={{
                  backgroundColor: "var(--bio-card-bg)",
                  color: "var(--bio-card-text)",
                  border: `var(--bio-border-width) solid var(--bio-card-border)`,
                  borderRadius: "var(--bio-radius-card)",
                  boxShadow: "var(--bio-shadow)",
                }}
              >
                <div className="relative aspect-video w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={block.thumbnail}
                    alt={block.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/35">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-zinc-950 shadow-lg transition-transform duration-200 group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </span>
                  </div>
                  {block.duration ? (
                    <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/80 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                      {block.duration}
                    </span>
                  ) : null}
                </div>
                <div className="p-4">
                  <h3 className="text-sm font-bold leading-snug">{block.title}</h3>
                  {block.caption ? (
                    <p
                      className="mt-1 text-xs"
                      style={{ color: "var(--bio-card-muted)" }}
                    >
                      {block.caption}
                    </p>
                  ) : null}
                </div>
              </a>
            );

          case "newsletter":
            return (
              <NewsletterCard
                key={block.id}
                block={block}
                theme={theme}
                sourceSlug={sourceSlug}
              />
            );

          case "faq":
            return <FaqAccordion key={block.id} block={block} theme={theme} />;

          default:
            return null;
        }
      })}
    </div>
  );
}
