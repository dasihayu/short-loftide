"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  Lock,
  MessageCircle,
  QrCode,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Wallet,
  X,
} from "lucide-react";
import type { ProductItem } from "@/lib/types/bio";
import { formatIDR, getDiscountPercent } from "@/lib/utils/format";
import { QrCodeSvg } from "@/components/bio/qr-code-svg";

interface CheckoutFlowProps {
  product: ProductItem;
}

type CheckoutStep = "form" | "payment" | "success";
type PaymentMethod = "qris" | "va" | "ewallet";
type VaBank = "BCA" | "Mandiri" | "BNI" | "BRI";
type EwalletProvider = "GoPay" | "ShopeePay" | "DANA" | "OVO";

const MOCK_VOUCHERS: Record<string, { label: string; percent: number }> = {
  LOFTIDE10: { label: "Diskon 10% Loftide", percent: 10 },
  LOFTIDE20: { label: "Diskon 20% Special", percent: 20 },
};

const VA_NUMBERS: Record<VaBank, string> = {
  BCA: "8801 0812 9940 2183",
  Mandiri: "8950 8081 2994 0218",
  BNI: "8277 0812 9940 2183",
  BRI: "2621 5081 2994 0218",
};

export function CheckoutFlow({ product }: CheckoutFlowProps) {
  const [step, setStep] = useState<CheckoutStep>("form");
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Buyer form state (siap dikirim ke POST API Loftide nanti)
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [notes, setNotes] = useState("");

  // Voucher state
  const [voucherInput, setVoucherInput] = useState("");
  const [appliedVoucher, setAppliedVoucher] = useState<{
    code: string;
    label: string;
    percent: number;
  } | null>(null);
  const [voucherError, setVoucherError] = useState<string | null>(null);

  // Payment method state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("qris");
  const [vaBank, setVaBank] = useState<VaBank>("BCA");
  const [ewallet, setEwallet] = useState<EwalletProvider>("GoPay");

  // Submission & Order state
  const [submitting, setSubmitting] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [orderCode, setOrderCode] = useState("");
  const [paymentReference, setPaymentReference] = useState<string | null>(null);
  const [deliveryUrl, setDeliveryUrl] = useState<string>(
    product.deliveryUrl || "https://loftide.com"
  );
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const isFree = Boolean(product.isFree || product.price <= 0);
  const baseDiscount = getDiscountPercent(product.price, product.originalPrice);

  const pricing = useMemo(() => {
    const subtotal = product.price;
    const voucherDiscount =
      !isFree && appliedVoucher
        ? Math.round((subtotal * appliedVoucher.percent) / 100)
        : 0;
    const total = Math.max(0, subtotal - voucherDiscount);
    return { subtotal, voucherDiscount, total };
  }, [product.price, isFree, appliedVoucher]);

  useEffect(() => {
    if (step !== "payment") return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [step]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (totalSeconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  const handleApplyVoucher = () => {
    const code = voucherInput.trim().toUpperCase();
    if (!code) return;
    const matched = MOCK_VOUCHERS[code];
    if (!matched) {
      setVoucherError("Kode voucher tidak valid. Coba LOFTIDE10.");
      return;
    }
    setAppliedVoucher({ code, ...matched });
    setVoucherError(null);
    setVoucherInput("");
  };

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !whatsapp.trim() || submitting) {
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product_slug: product.slug,
          customer_name: fullName.trim(),
          customer_email: email.trim(),
          customer_whatsapp: whatsapp.trim(),
          notes: notes.trim() || null,
          voucher_code: appliedVoucher?.code || null,
          payment_method: isFree || pricing.total === 0 ? "free" : paymentMethod,
          payment_channel:
            paymentMethod === "va"
              ? vaBank
              : paymentMethod === "ewallet"
              ? ewallet
              : "QRIS",
        }),
      });

      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json?.message || "Gagal membuat pesanan.");
      }

      const orderData = json?.data ?? {};
      setOrderCode(orderData.orderCode || `LFT-${Math.floor(100000 + Math.random() * 900000)}`);
      setPaymentReference(orderData.paymentReference || null);
      if (orderData.deliveryUrl) {
        setDeliveryUrl(orderData.deliveryUrl);
      }
      setSecondsLeft(15 * 60);
      setStep(orderData.status === "paid" ? "success" : "payment");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat memproses pesanan."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmPayment = async () => {
    if (!orderCode || confirming) return;
    setConfirming(true);
    setSubmitError(null);

    try {
      const res = await fetch(`/api/orders/${encodeURIComponent(orderCode)}/confirm`, {
        method: "POST",
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(json?.message || "Gagal mengonfirmasi pembayaran.");
      }
      if (json?.data?.deliveryUrl) {
        setDeliveryUrl(json.data.deliveryUrl);
      }
      setStep("success");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Gagal mengonfirmasi pembayaran."
      );
    } finally {
      setConfirming(false);
    }
  };

  const inputClassName =
    "h-12 w-full rounded-xl border border-zinc-300 bg-white px-4 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15";

  return (
    <div className="min-h-dvh bg-[#F4F6F5] text-zinc-950">
      <div className="mx-auto flex min-h-dvh w-full max-w-[540px] flex-col bg-white sm:my-6 sm:min-h-[calc(100dvh-3rem)] sm:overflow-hidden sm:rounded-[32px] sm:border sm:border-zinc-200/90 sm:shadow-xl">
        {/* Top Checkout Header */}
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-100 bg-white/95 px-4 py-3.5 backdrop-blur-md">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-bold text-zinc-800 transition hover:bg-zinc-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali</span>
          </Link>

          <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-900">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            <span>Checkout Loftide</span>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Aman</span>
          </span>
        </header>

        {/* STEP 1: FORM CHECKOUT */}
        {step === "form" ? (
          <form
            id="loftide-checkout-form"
            onSubmit={handleSubmitOrder}
            className="flex flex-1 flex-col"
          >
            <div className="flex-1 space-y-5 px-4 pb-8 pt-5 sm:px-5">
              {/* Product Summary Card */}
              <section className="overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-50/70">
                <div className="flex gap-3.5 p-3.5">
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-zinc-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        {product.category}
                      </span>
                      {product.rating ? (
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-zinc-600">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {product.rating.toFixed(1)}
                        </span>
                      ) : null}
                      {product.stockLeft ? (
                        <span className="rounded-md bg-rose-100 px-1.5 py-0.5 text-[10px] font-bold text-rose-700">
                          Sisa {product.stockLeft}
                        </span>
                      ) : null}
                    </div>
                    <h1 className="mt-1 text-sm font-bold leading-snug text-zinc-950">
                      {product.title}
                    </h1>
                    <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                      <span className="text-base font-extrabold text-emerald-700">
                        {isFree ? "Gratis" : formatIDR(product.price)}
                      </span>
                      {product.originalPrice &&
                      product.originalPrice > product.price ? (
                        <span className="text-xs text-zinc-400 line-through">
                          {formatIDR(product.originalPrice)}
                        </span>
                      ) : null}
                      {baseDiscount ? (
                        <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-600">
                          Hemat {baseDiscount}%
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* Collapsible Product Details */}
                <div className="border-t border-zinc-200/80">
                  <button
                    type="button"
                    onClick={() => setDetailsOpen((prev) => !prev)}
                    className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-semibold text-zinc-600 hover:text-zinc-900"
                  >
                    <span>Lihat detail &amp; benefit produk</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        detailsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {detailsOpen ? (
                    <div className="space-y-2.5 border-t border-zinc-200/70 bg-white px-4 py-3.5 text-xs leading-relaxed text-zinc-600">
                      <p>{product.description}</p>
                      <ul className="space-y-1.5">
                        {product.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-zinc-700">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </section>

              {/* Buyer Information Form */}
              <section className="space-y-3.5">
                <div>
                  <h2 className="text-sm font-bold text-zinc-950">
                    Data Pembeli
                  </h2>
                  <p className="mt-0.5 text-xs text-zinc-500">
                    Link akses produk &amp; bukti transaksi akan dikirim ke kontak di bawah ini.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="buyer-name"
                      className="mb-1.5 block text-xs font-semibold text-zinc-700"
                    >
                      Nama Lengkap <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="buyer-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Contoh: Dasi Hayu Permana"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="buyer-email"
                      className="mb-1.5 block text-xs font-semibold text-zinc-700"
                    >
                      Alamat Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="buyer-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nama@email.com"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="buyer-wa"
                      className="mb-1.5 block text-xs font-semibold text-zinc-700"
                    >
                      Nomor WhatsApp <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="buyer-wa"
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className={inputClassName}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="buyer-notes"
                      className="mb-1.5 block text-xs font-semibold text-zinc-700"
                    >
                      Catatan Tambahan{" "}
                      <span className="font-normal text-zinc-400">(opsional)</span>
                    </label>
                    <textarea
                      id="buyer-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Misal: catatan pesanan atau preferensi jadwal..."
                      className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/15"
                    />
                  </div>
                </div>
              </section>

              {/* Voucher & Payment Method (only for paid products) */}
              {!isFree ? (
                <>
                  <section className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-zinc-950">
                        Kode Voucher
                      </h2>
                      <span className="font-mono text-[11px] text-zinc-400">
                        Coba: LOFTIDE10
                      </span>
                    </div>

                    {appliedVoucher ? (
                      <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
                          <Tag className="h-4 w-4" />
                          <span>
                            {appliedVoucher.code} — {appliedVoucher.label}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setAppliedVoucher(null)}
                          aria-label="Hapus voucher"
                          className="cursor-pointer rounded-full p-1 text-emerald-700 hover:bg-emerald-100"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={voucherInput}
                          onChange={(e) => {
                            setVoucherInput(e.target.value);
                            setVoucherError(null);
                          }}
                          placeholder="Masukkan kode promo"
                          aria-label="Kode voucher"
                          className={`${inputClassName} uppercase`}
                        />
                        <button
                          type="button"
                          onClick={handleApplyVoucher}
                          className="h-12 shrink-0 cursor-pointer rounded-xl bg-zinc-900 px-5 text-xs font-bold text-white transition hover:bg-zinc-800"
                        >
                          Terapkan
                        </button>
                      </div>
                    )}

                    {voucherError ? (
                      <p className="text-xs font-medium text-rose-600">
                        {voucherError}
                      </p>
                    ) : null}
                  </section>

                  <section className="space-y-3">
                    <h2 className="text-sm font-bold text-zinc-950">
                      Metode Pembayaran
                    </h2>

                    <div className="space-y-2.5">
                      {/* QRIS */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("qris")}
                        className={`flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border p-3.5 text-left transition ${
                          paymentMethod === "qris"
                            ? "border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600"
                            : "border-zinc-200 bg-white hover:border-zinc-300"
                        }`}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                          <QrCode className="h-5 w-5" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-zinc-950">
                              QRIS
                            </span>
                            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                              Instan
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-zinc-500">
                            Scan pakai GoPay, OVO, DANA, ShopeePay &amp; Mobile Banking
                          </p>
                        </div>
                      </button>

                      {/* Virtual Account */}
                      <div
                        className={`rounded-2xl border transition ${
                          paymentMethod === "va"
                            ? "border-emerald-600 bg-emerald-50/40 ring-1 ring-emerald-600"
                            : "border-zinc-200 bg-white hover:border-zinc-300"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("va")}
                          className="flex w-full cursor-pointer items-center gap-3.5 p-3.5 text-left"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                            <Building2 className="h-5 w-5" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="text-sm font-bold text-zinc-950">
                              Virtual Account Bank
                            </span>
                            <p className="mt-0.5 text-xs text-zinc-500">
                              Transfer otomatis via BCA, Mandiri, BNI, atau BRI
                            </p>
                          </div>
                        </button>

                        {paymentMethod === "va" ? (
                          <div className="grid grid-cols-4 gap-2 border-t border-emerald-200/70 px-3.5 pb-3.5 pt-3">
                            {(["BCA", "Mandiri", "BNI", "BRI"] as VaBank[]).map(
                              (bank) => (
                                <button
                                  key={bank}
                                  type="button"
                                  onClick={() => setVaBank(bank)}
                                  className={`cursor-pointer rounded-xl py-2 text-xs font-bold transition ${
                                    vaBank === bank
                                      ? "bg-emerald-700 text-white shadow-xs"
                                      : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                                  }`}
                                >
                                  {bank}
                                </button>
                              )
                            )}
                          </div>
                        ) : null}
                      </div>

                      {/* E-Wallet */}
                      <div
                        className={`rounded-2xl border transition ${
                          paymentMethod === "ewallet"
                            ? "border-emerald-600 bg-emerald-50/40 ring-1 ring-emerald-600"
                            : "border-zinc-200 bg-white hover:border-zinc-300"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("ewallet")}
                          className="flex w-full cursor-pointer items-center gap-3.5 p-3.5 text-left"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                            <Wallet className="h-5 w-5" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="text-sm font-bold text-zinc-950">
                              E-Wallet
                            </span>
                            <p className="mt-0.5 text-xs text-zinc-500">
                              GoPay, ShopeePay, DANA, OVO
                            </p>
                          </div>
                        </button>

                        {paymentMethod === "ewallet" ? (
                          <div className="grid grid-cols-4 gap-2 border-t border-emerald-200/70 px-3.5 pb-3.5 pt-3">
                            {(
                              ["GoPay", "ShopeePay", "DANA", "OVO"] as EwalletProvider[]
                            ).map((provider) => (
                              <button
                                key={provider}
                                type="button"
                                onClick={() => setEwallet(provider)}
                                className={`cursor-pointer rounded-xl py-2 text-[11px] font-bold transition ${
                                  ewallet === provider
                                    ? "bg-emerald-700 text-white shadow-xs"
                                    : "border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                                }`}
                              >
                                {provider}
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </section>
                </>
              ) : null}

              {/* Price Breakdown */}
              {submitError ? (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"
                >
                  {submitError}
                </div>
              ) : null}

              <section className="rounded-2xl border border-zinc-200/90 bg-zinc-50/70 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Ringkasan Pembayaran
                </h2>
                <div className="mt-3 space-y-2 text-sm">
                  <div className="flex items-center justify-between text-zinc-600">
                    <span>Harga Produk</span>
                    <span className="font-medium text-zinc-900">
                      {isFree ? "Gratis" : formatIDR(pricing.subtotal)}
                    </span>
                  </div>
                  {pricing.voucherDiscount > 0 ? (
                    <div className="flex items-center justify-between text-emerald-700">
                      <span>Voucher ({appliedVoucher?.code})</span>
                      <span className="font-semibold">
                        -{formatIDR(pricing.voucherDiscount)}
                      </span>
                    </div>
                  ) : null}
                  <div className="flex items-center justify-between text-zinc-600">
                    <span>Biaya Layanan</span>
                    <span className="font-semibold text-emerald-700">Gratis</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-200 pt-2.5 text-base font-extrabold text-zinc-950">
                    <span>Total Bayar</span>
                    <span className="text-emerald-700">
                      {pricing.total === 0 ? "Gratis" : formatIDR(pricing.total)}
                    </span>
                  </div>
                </div>
              </section>
            </div>

            {/* Sticky Bottom Action Bar */}
            <div className="sticky bottom-0 z-20 border-t border-zinc-200 bg-white/95 px-4 py-3.5 backdrop-blur-md sm:px-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-medium text-zinc-500">
                    Total Bayar
                  </p>
                  <p className="text-lg font-extrabold tracking-tight text-zinc-950">
                    {pricing.total === 0 ? "Gratis" : formatIDR(pricing.total)}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-12 flex-1 max-w-[260px] cursor-pointer items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Memproses...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4" />
                      <span>
                        {pricing.total === 0
                          ? "Klaim Akses Gratis"
                          : "Bayar Sekarang"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        ) : null}

        {/* STEP 2: MENUNGGU PEMBAYARAN */}
        {step === "payment" ? (
          <div className="flex flex-1 flex-col justify-between px-4 py-6 sm:px-5">
            <div className="space-y-5">
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900">
                    <Clock className="h-4 w-4" />
                    Menunggu Pembayaran
                  </span>
                  <span className="rounded-lg bg-amber-200/80 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-950">
                    {formatTimer(secondsLeft)}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-amber-800">
                  Order <span className="font-mono font-bold">{orderCode}</span>{" "}
                  untuk <span className="font-semibold">{fullName}</span>. Selesaikan
                  pembayaran sebelum waktu habis.
                </p>
              </div>

              {/* Payment Instruction Card */}
              <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-3.5">
                  <div>
                    <p className="text-[11px] font-medium text-zinc-500">
                      Metode Dipilih
                    </p>
                    <p className="text-sm font-bold text-zinc-950">
                      {paymentMethod === "qris"
                        ? "QRIS (Semua E-Wallet & Bank)"
                        : paymentMethod === "va"
                        ? `Virtual Account ${vaBank}`
                        : `E-Wallet ${ewallet}`}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep("form")}
                    className="cursor-pointer text-xs font-semibold text-emerald-700 hover:underline"
                  >
                    Ubah
                  </button>
                </div>

                {paymentMethod === "qris" ? (
                  <div className="mt-5 flex flex-col items-center text-center">
                    <div className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-xs">
                      <QrCodeSvg
                        value={`LOFTIDE-QRIS-${orderCode}-${pricing.total}`}
                        size={184}
                      />
                    </div>
                    <p className="mt-3 text-xs text-zinc-500">
                      Scan QR di atas melalui aplikasi pembayaran pilihanmu
                    </p>
                  </div>
                ) : null}

                {paymentMethod === "va" ? (
                  <div className="mt-4 space-y-3">
                    <p className="text-xs font-medium text-zinc-500">
                      Nomor Virtual Account {vaBank}
                    </p>
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3">
                      <span className="font-mono text-base font-bold tracking-wider text-zinc-950">
                        {paymentReference || VA_NUMBERS[vaBank]}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            "va",
                            (paymentReference || VA_NUMBERS[vaBank]).replace(/\s/g, "")
                          )
                        }
                        className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-zinc-800"
                      >
                        {copiedField === "va" ? (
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
                  </div>
                ) : null}

                {paymentMethod === "ewallet" ? (
                  <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs leading-relaxed text-zinc-600">
                    Permintaan pembayaran <span className="font-bold text-zinc-900">{ewallet}</span>{" "}
                    akan diarahkan ke nomor{" "}
                    <span className="font-mono font-bold text-zinc-900">{whatsapp}</span>{" "}
                    setelah terhubung ke payment gateway Loftide.
                  </div>
                ) : null}

                {/* Total Nominal to Pay */}
                <div className="mt-5 flex items-center justify-between rounded-xl bg-emerald-50/70 px-4 py-3">
                  <div>
                    <p className="text-[11px] font-medium text-emerald-800">
                      Total Pembayaran
                    </p>
                    <p className="text-lg font-extrabold text-emerald-700">
                      {formatIDR(pricing.total)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("total", String(pricing.total))}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-50"
                  >
                    {copiedField === "total" ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Nominal</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5">
              {submitError ? (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700"
                >
                  {submitError}
                </div>
              ) : null}
              <button
                type="button"
                disabled={confirming}
                onClick={handleConfirmPayment}
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-60"
              >
                {confirming ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Mengonfirmasi...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Konfirmasi Pembayaran (Simulasi)</span>
                  </>
                )}
              </button>
              <p className="text-center text-[11px] text-zinc-400">
                Terhubung langsung ke API Loftide — pesanan tersimpan di database Loftide.
              </p>
            </div>
          </div>
        ) : null}

        {/* STEP 3: PEMBAYARAN BERHASIL */}
        {step === "success" ? (
          <div className="flex flex-1 flex-col items-center justify-center px-5 py-10 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <span className="mt-4 rounded-full bg-emerald-50 px-3 py-1 font-mono text-xs font-bold text-emerald-700">
              {orderCode}
            </span>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950">
              {isFree ? "Akses Produk Aktif!" : "Pembayaran Berhasil!"}
            </h1>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-600">
              Terima kasih, <span className="font-semibold text-zinc-900">{fullName}</span>!
              Detail transaksi dan tautan akses produk{" "}
              <span className="font-semibold text-zinc-900">{product.title}</span>{" "}
              sudah dikirim ke <span className="font-mono text-xs">{email}</span> dan
              WhatsApp <span className="font-mono text-xs">{whatsapp}</span>.
            </p>

            <div className="mt-6 w-full rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-left">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="h-14 w-16 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-zinc-950">
                    {product.title}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-emerald-700">
                    {pricing.total === 0 ? "Gratis" : formatIDR(pricing.total)} • Lunas
                  </p>
                </div>
              </div>
              <a
                href={deliveryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-bold text-white transition hover:bg-emerald-700"
              >
                <span>Akses Produk Sekarang</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-4 flex w-full flex-col gap-2.5 sm:flex-row">
              {product.whatsappUrl ? (
                <a
                  href={product.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 text-xs font-bold text-zinc-800 transition hover:bg-zinc-50"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>Butuh Bantuan? Chat CS</span>
                </a>
              ) : null}
              <Link
                href="/"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-900 px-4 text-xs font-bold text-white transition hover:bg-zinc-800"
              >
                <span>Kembali ke Loftide</span>
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
