import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";

export default function ProductNotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#F4F6F5] px-4 text-center text-zinc-950">
      <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
          <ShoppingBag className="h-7 w-7" />
        </div>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight">
          Produk tidak ditemukan
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          Produk yang kamu tuju sudah tidak tersedia atau tautannya telah
          diperbarui oleh Loftide.
        </p>

        <Link
          href="/"
          className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-5 text-sm font-bold text-white transition hover:bg-zinc-800"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Kembali ke Halaman Loftide</span>
        </Link>
      </div>
    </div>
  );
}
