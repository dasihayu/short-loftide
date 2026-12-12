import {
  HOME_BIO_PAGE,
  LOFTIDE_PRODUCTS,
  LOFTIDE_SLUG_LIST,
  LOFTIDE_SLUG_PAGES,
} from "@/lib/data/mock-pages";
import type { BioPageData, ProductItem } from "@/lib/types/bio";

/**
 * Data access layer untuk halaman short link & checkout resmi Loftide.
 *
 * Saat ini memakai mock data lokal agar fokus ke tampilan & alur pembelian.
 * Nanti saat API Loftide Dashboard sudah tersedia:
 * - `getHomeBioPage()` -> fetch(`${LOFTIDE_API_URL}/short/home`)
 * - `getBioPageBySlug(slug)` -> fetch(`${LOFTIDE_API_URL}/short/${slug}`)
 * - `getProductBySlug(productSlug)` -> fetch(`${LOFTIDE_API_URL}/products/${productSlug}`)
 */
export async function getHomeBioPage(): Promise<BioPageData> {
  return HOME_BIO_PAGE;
}

export async function getBioPageBySlug(slug: string): Promise<BioPageData | null> {
  const normalized = slug.trim().toLowerCase();
  if (!normalized || normalized === "home" || normalized === "loftide") {
    return HOME_BIO_PAGE;
  }
  return LOFTIDE_SLUG_PAGES[normalized] ?? null;
}

export function getDemoSlugs(): string[] {
  return LOFTIDE_SLUG_LIST;
}

export async function getProductBySlug(
  productSlug: string
): Promise<ProductItem | null> {
  const normalized = productSlug.trim().toLowerCase();
  return LOFTIDE_PRODUCTS.find((p) => p.slug === normalized) ?? null;
}

export function getProductSlugs(): string[] {
  return LOFTIDE_PRODUCTS.map((p) => p.slug);
}
