"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Share2, Sparkles } from "lucide-react";
import type { BioPageData, ProductItem } from "@/lib/types/bio";
import {
  getBackgroundPatternStyle,
  getThemeCssVariables,
} from "@/lib/themes/presets";
import { BioHeader } from "@/components/bio/bio-header";
import { BlockRenderer } from "@/components/bio/block-renderer";
import { ProductModal } from "@/components/bio/product-modal";
import { ShareModal } from "@/components/bio/share-modal";
import { QrCodeSvg } from "@/components/bio/qr-code-svg";

interface BioPageShellProps {
  data: BioPageData;
  isHome?: boolean;
}

export function BioPageShell({ data, isHome = false }: BioPageShellProps) {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [shareOpen, setShareOpen] = useState(false);

  const theme = data.theme;
  const cssVars = useMemo(() => getThemeCssVariables(theme), [theme]);
  const patternStyle = useMemo(() => getBackgroundPatternStyle(theme), [theme]);

  const shortPath = data.slug ? `/${data.slug}` : "";
  const shortDisplayUrl = `short.loftide.com${shortPath}`;

  return (
    <div
      className="relative min-h-dvh w-full overflow-x-clip transition-colors duration-300"
      style={{
        ...cssVars,
        fontFamily: "var(--bio-font)",
        background: theme.background.outerValue ?? theme.background.value,
        color: "var(--bio-text)",
      }}
    >
      {/* Desktop subtle outer pattern */}
      <div
        className="pointer-events-none fixed inset-0 opacity-60"
        style={patternStyle}
      />

      {/* Centered Mobile-First Column */}
      <div
        className="relative mx-auto flex min-h-dvh w-full max-w-[540px] flex-col sm:my-6 sm:min-h-[calc(100dvh-3rem)] sm:overflow-hidden sm:rounded-[32px] sm:shadow-2xl"
        style={{
          background: theme.background.value,
          border:
            theme.buttonStyle === "brutalist"
              ? "2px solid var(--bio-card-border)"
              : "1px solid var(--bio-card-border)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={patternStyle}
        />

        {/* Minimal Floating Action Overlay (Back on sub-pages, Share on top-right) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between p-4">
          {!isHome ? (
            <Link
              href="/"
              aria-label="Kembali ke Halaman Utama Loftide"
              className="pointer-events-auto inline-flex h-9 items-center gap-1.5 rounded-full bg-black/35 px-3 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-black/50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Loftide</span>
            </Link>
          ) : (
            <span />
          )}

          <button
            type="button"
            onClick={() => setShareOpen(true)}
            aria-label="Bagikan halaman"
            className="pointer-events-auto inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/35 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/50"
          >
            <Share2 className="h-4 w-4" />
          </button>
        </div>

        {/* Main Content Area */}
        <main className="relative z-10 flex-1 px-4 pb-12 pt-4">
          <BioHeader profile={data.profile} theme={theme} />

          <section className="mt-6" aria-label="Konten halaman">
            <BlockRenderer
              blocks={data.blocks}
              theme={theme}
              sourceSlug={data.slug || "home"}
              onSelectProduct={setSelectedProduct}
            />
          </section>

          {/* Official Loftide Footer */}
          {data.showBranding !== false ? (
            <footer className="mt-10 flex flex-col items-center gap-2 pb-4 text-center">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {(
                  data.navPages && data.navPages.length > 0
                    ? data.navPages.map((p) => ({
                        href: p.isHome || !p.slug ? "/" : `/${p.slug}`,
                        label: p.label,
                      }))
                    : [
                        { href: "/", label: "Utama" },
                        { href: "/promo", label: "Promo" },
                        { href: "/launch", label: "Launch" },
                      ]
                ).map((navItem) => {
                  const isCurrent =
                    (navItem.href === "/" && isHome) ||
                    navItem.href === shortPath;
                  return (
                    <Link
                      key={navItem.href}
                      href={navItem.href}
                      className="rounded-full px-3 py-1 text-[11px] font-semibold transition"
                      style={{
                        backgroundColor: isCurrent
                          ? "var(--bio-accent)"
                          : "var(--bio-card-bg)",
                        color: isCurrent
                          ? "var(--bio-accent-text)"
                          : "var(--bio-card-muted)",
                        border: `1px solid ${
                          isCurrent ? "transparent" : "var(--bio-card-border)"
                        }`,
                      }}
                    >
                      {navItem.label}
                    </Link>
                  );
                })}
              </div>
              <p
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold"
                style={{ color: "var(--bio-text)" }}
              >
                <Sparkles
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--bio-accent)" }}
                />
                <span>Loftide Official</span>
              </p>
              <p
                className="font-mono text-[11px]"
                style={{ color: "var(--bio-muted)" }}
              >
                {shortDisplayUrl}
              </p>
            </footer>
          ) : null}
        </main>

        {/* Optional Floating WhatsApp FAB */}
        {data.profile.whatsappFab ? (
          <a
            href={data.profile.whatsappFab.url}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-950/25 transition hover:scale-105 hover:bg-emerald-500 lg:bottom-6 lg:right-[calc(50%-255px)]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{data.profile.whatsappFab.label}</span>
          </a>
        ) : null}
      </div>

      {/* Desktop Floating "View on Mobile" QR Badge */}
      <aside className="fixed bottom-6 right-6 z-20 hidden w-[144px] flex-col items-center rounded-2xl border border-zinc-200/80 bg-white/95 p-3 text-center text-zinc-900 shadow-xl backdrop-blur-md xl:flex">
        <QrCodeSvg value={`https://${shortDisplayUrl}`} size={102} />
        <span className="mt-2 text-[11px] font-bold text-zinc-800">
          Buka di HP
        </span>
        <span className="font-mono text-[10px] text-zinc-500">
          {shortPath || "short.loftide.com"}
        </span>
      </aside>

      {/* Interactive Modals */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <ShareModal
        open={shareOpen}
        slug={data.slug}
        profile={data.profile}
        onClose={() => setShareOpen(false)}
      />
    </div>
  );
}
