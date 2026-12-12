"use client";

interface QrCodeSvgProps {
  value: string;
  size?: number;
  fgColor?: string;
  bgColor?: string;
}

/**
 * Deterministic visual QR-style matrix SVG for preview/share cards.
 * Keeps zero extra runtime dependencies while rendering crisp vector blocks.
 */
export function QrCodeSvg({
  value,
  size = 112,
  fgColor = "#141413",
  bgColor = "#FFFFFF",
}: QrCodeSvgProps) {
  const grid = 21;
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r: number, c: number) => {
    const inTopLeft = r < 7 && c < 7;
    const inTopRight = r < 7 && c >= grid - 7;
    const inBottomLeft = r >= grid - 7 && c < 7;
    return inTopLeft || inTopRight || inBottomLeft;
  };

  const isFinderFilled = (r: number, c: number) => {
    const lr = r < 7 ? r : r - (grid - 7);
    const lc = c < 7 ? c : c - (grid - 7);
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  const cells: { r: number; c: number }[] = [];
  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      if (isFinder(r, c)) {
        if (isFinderFilled(r, c)) cells.push({ r, c });
        continue;
      }
      // Leave small center emblem clear
      if (r >= 9 && r <= 11 && c >= 9 && c <= 11) continue;
      // Quiet zone around finders
      if (
        (r === 7 && c <= 7) ||
        (c === 7 && r <= 7) ||
        (r === 7 && c >= grid - 8) ||
        (c === grid - 8 && r <= 7) ||
        (r === grid - 8 && c <= 7) ||
        (c === 7 && r >= grid - 8)
      ) {
        continue;
      }
      const seed = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
      if (seed % 100 < 48) {
        cells.push({ r, c });
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${grid + 2} ${grid + 2}`}
      fill="none"
      role="img"
      aria-label={`QR Code untuk ${value}`}
    >
      <rect width={grid + 2} height={grid + 2} rx="2" fill={bgColor} />
      {cells.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={c + 1}
          y={r + 1}
          width="0.92"
          height="0.92"
          rx="0.18"
          fill={fgColor}
        />
      ))}
      <rect
        x="9.8"
        y="9.8"
        width="3.4"
        height="3.4"
        rx="0.8"
        fill={fgColor}
      />
      <circle cx="11.5" cy="11.5" r="0.85" fill={bgColor} />
    </svg>
  );
}
