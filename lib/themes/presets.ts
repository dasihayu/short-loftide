import type { CSSProperties } from "react";
import type {
  ThemeConfig,
  ThemeFontFamily,
  ThemeRadius,
  ThemeShadow,
} from "@/lib/types/bio";

export const THEME_PRESETS: Record<string, ThemeConfig> = {
  "minimal-light": {
    id: "minimal-light",
    name: "Editorial Light",
    tagline: "Bersih, modern, fokus pada konten",
    mode: "light",
    fontFamily: "jakarta",
    layoutStyle: "floating",
    background: {
      type: "pattern",
      value: "#F6F6F3",
      outerValue: "linear-gradient(160deg, #EFEFEA 0%, #F8F8F6 50%, #ECECE6 100%)",
      pattern: "dots",
      patternColor: "rgba(24, 24, 27, 0.08)",
    },
    colors: {
      text: "#141413",
      mutedText: "#63635E",
      accent: "#18181B",
      accentText: "#FFFFFF",
      cardBg: "#FFFFFF",
      cardHoverBg: "#FAF9F5",
      cardBorder: "rgba(24, 24, 27, 0.10)",
      cardText: "#141413",
      cardMutedText: "#6B6B66",
      badgeBg: "#F1F0EA",
      badgeText: "#27272A",
      headerBg: "rgba(255, 255, 255, 0.85)",
      headerText: "#141413",
      avatarRing: "#FFFFFF",
    },
    buttonStyle: "filled",
    radius: "xl",
    shadow: "soft",
  },

  "storefront-emerald": {
    id: "storefront-emerald",
    name: "Storefront Mint",
    tagline: "Optimal untuk katalog & produk digital",
    mode: "light",
    fontFamily: "jakarta",
    layoutStyle: "storefront",
    background: {
      type: "gradient",
      value: "linear-gradient(180deg, #F3FBF7 0%, #FFFFFF 36%, #F4F7F5 100%)",
      outerValue: "linear-gradient(145deg, #0D3B2A 0%, #14533C 45%, #0A2E21 100%)",
      pattern: "none",
    },
    colors: {
      text: "#0F241B",
      mutedText: "#4B6358",
      accent: "#0E9F6E",
      accentText: "#FFFFFF",
      cardBg: "#FFFFFF",
      cardHoverBg: "#F5FBF8",
      cardBorder: "rgba(14, 159, 110, 0.16)",
      cardText: "#0F241B",
      cardMutedText: "#567064",
      badgeBg: "#E3F8EE",
      badgeText: "#0A734F",
      headerBg: "rgba(15, 36, 27, 0.94)",
      headerText: "#FFFFFF",
      avatarRing: "#FFFFFF",
    },
    buttonStyle: "filled",
    radius: "xl",
    shadow: "soft",
  },

  "midnight-glass": {
    id: "midnight-glass",
    name: "Midnight Glass",
    tagline: "Gelap elegan dengan sentuhan kaca",
    mode: "dark",
    fontFamily: "space",
    layoutStyle: "floating",
    background: {
      type: "mesh",
      value:
        "radial-gradient(circle at 15% 15%, rgba(99, 102, 241, 0.34), transparent 42%), radial-gradient(circle at 85% 22%, rgba(20, 184, 166, 0.24), transparent 44%), radial-gradient(circle at 50% 90%, rgba(168, 85, 247, 0.22), transparent 50%), #090A10",
      outerValue: "#06070C",
      pattern: "grid",
      patternColor: "rgba(255, 255, 255, 0.04)",
    },
    colors: {
      text: "#F4F5F8",
      mutedText: "#9CA3B8",
      accent: "#6366F1",
      accentText: "#FFFFFF",
      cardBg: "rgba(255, 255, 255, 0.065)",
      cardHoverBg: "rgba(255, 255, 255, 0.115)",
      cardBorder: "rgba(255, 255, 255, 0.13)",
      cardText: "#F8FAFC",
      cardMutedText: "#A1A9BE",
      badgeBg: "rgba(99, 102, 241, 0.22)",
      badgeText: "#C7D2FE",
      headerBg: "rgba(15, 17, 26, 0.80)",
      headerText: "#F4F5F8",
      avatarRing: "rgba(129, 140, 248, 0.65)",
    },
    buttonStyle: "glass",
    radius: "xl",
    shadow: "elevated",
  },

  "warm-brutalist": {
    id: "warm-brutalist",
    name: "Warm Brutalist",
    tagline: "Tegas, playful, dengan shadow kontras",
    mode: "light",
    fontFamily: "space",
    layoutStyle: "floating",
    background: {
      type: "solid",
      value: "#FBF3E4",
      outerValue: "linear-gradient(135deg, #F5E6CC 0%, #FBF3E4 55%, #F2D7B6 100%)",
      pattern: "dots",
      patternColor: "rgba(28, 25, 23, 0.11)",
    },
    colors: {
      text: "#1C1917",
      mutedText: "#57534E",
      accent: "#D95D39",
      accentText: "#FFFDF9",
      cardBg: "#FFFDF9",
      cardHoverBg: "#FFF7EB",
      cardBorder: "#1C1917",
      cardText: "#1C1917",
      cardMutedText: "#57534E",
      badgeBg: "#FDE047",
      badgeText: "#1C1917",
      headerBg: "#FFFDF9",
      headerText: "#1C1917",
      avatarRing: "#1C1917",
    },
    buttonStyle: "brutalist",
    radius: "md",
    shadow: "brutal",
  },

  "editorial-serif": {
    id: "editorial-serif",
    name: "Atelier Serif",
    tagline: "Estetika majalah & brand premium",
    mode: "light",
    fontFamily: "playfair",
    layoutStyle: "floating",
    background: {
      type: "solid",
      value: "#F4EFEA",
      outerValue: "linear-gradient(180deg, #EBE4DC 0%, #F4EFEA 100%)",
      pattern: "none",
    },
    colors: {
      text: "#231F1D",
      mutedText: "#6E655F",
      accent: "#7C2D12",
      accentText: "#FDF8F5",
      cardBg: "rgba(255, 252, 249, 0.85)",
      cardHoverBg: "#FFFFFF",
      cardBorder: "rgba(35, 31, 29, 0.18)",
      cardText: "#231F1D",
      cardMutedText: "#6E655F",
      badgeBg: "#E9DFD5",
      badgeText: "#5A2512",
      headerBg: "rgba(244, 239, 234, 0.90)",
      headerText: "#231F1D",
      avatarRing: "#DFD4C8",
    },
    buttonStyle: "outline",
    radius: "full",
    shadow: "none",
  },

  "lime-pulse": {
    id: "lime-pulse",
    name: "Lime Pulse",
    tagline: "Enerjik ala kreator modern",
    mode: "dark",
    fontFamily: "jakarta",
    layoutStyle: "floating",
    background: {
      type: "gradient",
      value: "linear-gradient(165deg, #163011 0%, #1F4417 50%, #11240D 100%)",
      outerValue: "#0E1F0B",
      pattern: "none",
    },
    colors: {
      text: "#F7FEE7",
      mutedText: "#C7DCBA",
      accent: "#D2E823",
      accentText: "#14240F",
      cardBg: "rgba(255, 255, 255, 0.09)",
      cardHoverBg: "rgba(210, 232, 35, 0.18)",
      cardBorder: "rgba(210, 232, 35, 0.30)",
      cardText: "#F7FEE7",
      cardMutedText: "#C7DCBA",
      badgeBg: "#D2E823",
      badgeText: "#14240F",
      headerBg: "rgba(18, 41, 14, 0.88)",
      headerText: "#F7FEE7",
      avatarRing: "#D2E823",
    },
    buttonStyle: "glass",
    radius: "full",
    shadow: "soft",
  },
};

export const THEME_PRESET_LIST: ThemeConfig[] = Object.values(THEME_PRESETS);

const FONT_MAP: Record<ThemeFontFamily, string> = {
  jakarta: "var(--font-jakarta), ui-sans-serif, system-ui, sans-serif",
  space: "var(--font-space), ui-sans-serif, system-ui, sans-serif",
  playfair: "var(--font-playfair), Georgia, serif",
  mono: "var(--font-mono), ui-monospace, monospace",
};

const RADIUS_CARD_MAP: Record<ThemeRadius, string> = {
  none: "4px",
  md: "12px",
  xl: "18px",
  full: "28px",
};

const RADIUS_BUTTON_MAP: Record<ThemeRadius, string> = {
  none: "4px",
  md: "12px",
  xl: "16px",
  full: "9999px",
};

const SHADOW_MAP: Record<ThemeShadow, string> = {
  none: "none",
  soft: "0 2px 10px -2px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.04)",
  elevated: "0 12px 30px -10px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
  brutal: "4px 4px 0px #1C1917",
};

export function getThemeCssVariables(theme: ThemeConfig): CSSProperties {
  return {
    "--bio-font": FONT_MAP[theme.fontFamily],
    "--bio-text": theme.colors.text,
    "--bio-muted": theme.colors.mutedText,
    "--bio-accent": theme.colors.accent,
    "--bio-accent-text": theme.colors.accentText,
    "--bio-card-bg": theme.colors.cardBg,
    "--bio-card-hover": theme.colors.cardHoverBg,
    "--bio-card-border": theme.colors.cardBorder,
    "--bio-card-text": theme.colors.cardText,
    "--bio-card-muted": theme.colors.cardMutedText,
    "--bio-badge-bg": theme.colors.badgeBg,
    "--bio-badge-text": theme.colors.badgeText,
    "--bio-header-bg": theme.colors.headerBg,
    "--bio-header-text": theme.colors.headerText,
    "--bio-avatar-ring": theme.colors.avatarRing,
    "--bio-radius-card": RADIUS_CARD_MAP[theme.radius],
    "--bio-radius-btn": RADIUS_BUTTON_MAP[theme.radius],
    "--bio-shadow": SHADOW_MAP[theme.shadow],
    "--bio-border-width": theme.buttonStyle === "brutalist" ? "2px" : "1px",
  } as CSSProperties;
}

export function getBackgroundPatternStyle(theme: ThemeConfig): CSSProperties {
  const { pattern, patternColor } = theme.background;
  if (!pattern || pattern === "none" || !patternColor) return {};

  if (pattern === "dots") {
    return {
      backgroundImage: `radial-gradient(${patternColor} 1.25px, transparent 1.25px)`,
      backgroundSize: "20px 20px",
    };
  }

  if (pattern === "grid") {
    return {
      backgroundImage: `linear-gradient(${patternColor} 1px, transparent 1px), linear-gradient(90deg, ${patternColor} 1px, transparent 1px)`,
      backgroundSize: "28px 28px",
    };
  }

  return {};
}
