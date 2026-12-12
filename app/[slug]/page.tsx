import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBioPageBySlug, getDemoSlugs } from "@/lib/data/bio-repository";
import { BioPageShell } from "@/components/bio/bio-page-shell";

export async function generateStaticParams() {
  return getDemoSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = await getBioPageBySlug(slug);

  if (!page) {
    return {
      title: "Halaman Tidak Ditemukan",
      description: "Short link yang kamu cari tidak tersedia di Loftide Short.",
    };
  }

  return {
    title: page.seo.title,
    description: page.seo.description,
    openGraph: {
      title: page.seo.title,
      description: page.seo.description,
    },
  };
}

function BioPageSkeleton() {
  return (
    <div className="flex min-h-dvh items-start justify-center bg-[#F7F7F4] p-4 sm:p-6">
      <div className="w-full max-w-[540px] animate-pulse space-y-5 rounded-[32px] border border-zinc-200 bg-white p-6">
        <div className="h-36 w-full rounded-2xl bg-zinc-200/80" />
        <div className="flex flex-col items-center gap-2.5">
          <div className="-mt-14 h-24 w-24 rounded-full border-4 border-white bg-zinc-200" />
          <div className="h-5 w-40 rounded-lg bg-zinc-200" />
          <div className="h-3.5 w-24 rounded-lg bg-zinc-100" />
          <div className="h-3.5 w-64 rounded-lg bg-zinc-100" />
        </div>
        <div className="space-y-3 pt-2">
          <div className="h-16 w-full rounded-2xl bg-zinc-100" />
          <div className="h-16 w-full rounded-2xl bg-zinc-100" />
          <div className="h-16 w-full rounded-2xl bg-zinc-100" />
        </div>
      </div>
    </div>
  );
}

async function BioSlugContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const data = await getBioPageBySlug(slug);

  if (!data) {
    notFound();
  }

  return <BioPageShell data={data} />;
}

export default function BioSlugPage({ params }: PageProps<"/[slug]">) {
  return (
    <Suspense fallback={<BioPageSkeleton />}>
      <BioSlugContent paramsPromise={params} />
    </Suspense>
  );
}
