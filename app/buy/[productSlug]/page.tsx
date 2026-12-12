import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getProductSlugs,
} from "@/lib/data/bio-repository";
import { CheckoutFlow } from "@/components/checkout/checkout-flow";

export async function generateStaticParams() {
  return getProductSlugs().map((productSlug) => ({ productSlug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/buy/[productSlug]">): Promise<Metadata> {
  const { productSlug } = await params;
  const product = await getProductBySlug(productSlug);

  if (!product) {
    return {
      title: "Produk Tidak Ditemukan",
      description: "Produk yang kamu cari tidak tersedia di Loftide.",
    };
  }

  return {
    title: `Beli ${product.title}`,
    description: product.description,
  };
}

function CheckoutSkeleton() {
  return (
    <div className="flex min-h-dvh items-start justify-center bg-[#F4F6F5] p-4 sm:p-6">
      <div className="w-full max-w-[540px] animate-pulse space-y-5 rounded-[32px] border border-zinc-200 bg-white p-5">
        <div className="h-10 w-full rounded-xl bg-zinc-100" />
        <div className="h-28 w-full rounded-2xl bg-zinc-100" />
        <div className="space-y-3">
          <div className="h-12 w-full rounded-xl bg-zinc-100" />
          <div className="h-12 w-full rounded-xl bg-zinc-100" />
          <div className="h-12 w-full rounded-xl bg-zinc-100" />
        </div>
        <div className="h-32 w-full rounded-2xl bg-zinc-100" />
      </div>
    </div>
  );
}

async function CheckoutContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ productSlug: string }>;
}) {
  const { productSlug } = await paramsPromise;
  const product = await getProductBySlug(productSlug);

  if (!product) {
    notFound();
  }

  return <CheckoutFlow product={product} />;
}

export default function BuyProductPage({
  params,
}: PageProps<"/buy/[productSlug]">) {
  return (
    <Suspense fallback={<CheckoutSkeleton />}>
      <CheckoutContent paramsPromise={params} />
    </Suspense>
  );
}
