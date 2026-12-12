import Link from "next/link";
import { ArrowLeft, Compass, Sparkles } from "lucide-react";

export default function BioNotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#F7F7F4] px-4 text-center text-zinc-950">
      <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-950 text-[#D2E823]">
          <Compass className="h-7 w-7" />
        </div>
        <h1 className="mt-5 text-2xl font-extrabold tracking-tight">
          Tautan tidak ditemukan
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
          Short link Loftide yang kamu buka belum tersedia atau masa berlakunya
          sudah berakhir.
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-zinc-950 px-5 text-sm font-bold text-white transition hover:bg-zinc-800"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Halaman Utama Loftide</span>
          </Link>
          <Link
            href="/promo"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-zinc-200 bg-zinc-50 px-5 text-sm font-bold text-zinc-800 transition hover:bg-zinc-100"
          >
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <span>Lihat Promo</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
