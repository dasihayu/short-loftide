import {
  isLoftideApiConfigured,
  loftideApiFetch,
} from "@/lib/api/loftide-client";
import {
  HOME_BIO_PAGE,
  LOFTIDE_PRODUCTS,
  LOFTIDE_SLUG_LIST,
  LOFTIDE_SLUG_PAGES,
} from "@/lib/data/mock-pages";
import type { BioPageData, ProductItem } from "@/lib/types/bio";

/**
 * Data access layer untuk halaman short link & checkout resmi Loftide.
 * Mengambil data live secara server-side dari Loftide API dengan header X-Loftide-Api-Key.
 */
export async function getHomeBioPage(): Promise<BioPageData> {
  if (isLoftideApiConfigured()) {
    const result = await loftideApiFetch<{ data: BioPageData }>(
      "/api/v1/short/home"
    );
    if (result.ok && result.data?.data) {
      return result.data.data;
    }
  }

  return HOME_BIO_PAGE;
}

export async function getBioPageBySlug(
  slug: string
): Promise<BioPageData | null> {
  const normalized = slug.trim().toLowerCase();

  if (isLoftideApiConfigured()) {
    const endpoint =
      !normalized || normalized === "home"
        ? "/api/v1/short/home"
        : `/api/v1/short/pages/${encodeURIComponent(normalized)}`;

    const result = await loftideApiFetch<{ data: BioPageData }>(endpoint);

    if (result.ok && result.data?.data) {
      return result.data.data;
    }

    if (result.status === 404) {
      return null;
    }
  }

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

  if (isLoftideApiConfigured()) {
    const result = await loftideApiFetch<{ data: ProductItem }>(
      `/api/v1/short/products/${encodeURIComponent(normalized)}`
    );

    if (result.ok && result.data?.data) {
      return result.data.data;
    }

    if (result.status === 404) {
      return null;
    }
  }

  return LOFTIDE_PRODUCTS.find((p) => p.slug === normalized) ?? null;
}

export function getProductSlugs(): string[] {
  return LOFTIDE_PRODUCTS.map((p) => p.slug);
}
