export function formatIDR(amount: number): string {
  if (amount <= 0) return "Gratis";
  const formatted = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp ${formatted}`;
}

export function getDiscountPercent(price: number, originalPrice?: number): number | null {
  if (!originalPrice || originalPrice <= price || price <= 0) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function isInternalHref(url: string): boolean {
  return url.startsWith("/");
}
