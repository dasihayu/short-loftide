export type SocialPlatform =
  | "instagram"
  | "tiktok"
  | "youtube"
  | "x"
  | "linkedin"
  | "github"
  | "whatsapp"
  | "threads"
  | "spotify"
  | "website"
  | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

export type ThemeFontFamily = "jakarta" | "space" | "playfair" | "mono";
export type ThemeButtonStyle = "filled" | "outline" | "soft" | "glass" | "brutalist";
export type ThemeRadius = "none" | "md" | "xl" | "full";
export type ThemeShadow = "none" | "soft" | "elevated" | "brutal";
export type PageChromeStyle = "floating" | "storefront";

export interface ThemeBackground {
  type: "solid" | "gradient" | "mesh" | "pattern";
  value: string;
  outerValue?: string;
  pattern?: "dots" | "grid" | "none";
  patternColor?: string;
}

export interface ThemeConfig {
  id: string;
  name: string;
  tagline: string;
  mode: "light" | "dark";
  fontFamily: ThemeFontFamily;
  layoutStyle: PageChromeStyle;
  background: ThemeBackground;
  colors: {
    text: string;
    mutedText: string;
    accent: string;
    accentText: string;
    cardBg: string;
    cardHoverBg: string;
    cardBorder: string;
    cardText: string;
    cardMutedText: string;
    badgeBg: string;
    badgeText: string;
    headerBg: string;
    headerText: string;
    avatarRing: string;
  };
  buttonStyle: ThemeButtonStyle;
  radius: ThemeRadius;
  shadow: ThemeShadow;
}

export type BlockCategory = "all" | "links" | "products" | "info";

export interface ProductItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: "Digital Product" | "Course" | "1:1 Session" | "Template" | "Merch" | "Event";
  price: number;
  originalPrice?: number;
  currency?: string;
  isFree?: boolean;
  thumbnail: string;
  badge?: string;
  stockLeft?: number;
  soldCount?: number;
  rating?: number;
  description: string;
  highlights: string[];
  checkoutUrl: string;
  deliveryUrl?: string;
  whatsappUrl?: string;
}

export interface SectionHeaderBlock {
  id: string;
  type: "section_header";
  category?: BlockCategory;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export interface AnnouncementBlock {
  id: string;
  type: "announcement";
  category?: BlockCategory;
  eyebrow?: string;
  title: string;
  description?: string;
  tag?: string;
  ctaLabel?: string;
  url?: string;
}

export interface FeaturedLinkBlock {
  id: string;
  type: "featured_link";
  category?: BlockCategory;
  title: string;
  subtitle?: string;
  url: string;
  image: string;
  badge?: string;
  ctaLabel?: string;
}

export interface LinkBlock {
  id: string;
  type: "link";
  category?: BlockCategory;
  title: string;
  subtitle?: string;
  url: string;
  icon?: string;
  thumbnail?: string;
  badge?: string;
  highlight?: boolean;
}

export interface ProductListBlock {
  id: string;
  type: "product_list";
  category?: BlockCategory;
  title?: string;
  items: ProductItem[];
}

export interface ProductGridBlock {
  id: string;
  type: "product_grid";
  category?: BlockCategory;
  title?: string;
  items: ProductItem[];
}

export interface VideoEmbedBlock {
  id: string;
  type: "video_embed";
  category?: BlockCategory;
  title: string;
  caption?: string;
  thumbnail: string;
  duration?: string;
  url: string;
}

export interface NewsletterBlock {
  id: string;
  type: "newsletter";
  category?: BlockCategory;
  title: string;
  description: string;
  placeholder?: string;
  buttonLabel?: string;
  successMessage?: string;
}

export interface FaqBlock {
  id: string;
  type: "faq";
  category?: BlockCategory;
  title?: string;
  items: {
    question: string;
    answer: string;
  }[];
}

export interface DividerBlock {
  id: string;
  type: "divider";
  category?: BlockCategory;
  label?: string;
}

export type BioBlock =
  | SectionHeaderBlock
  | AnnouncementBlock
  | FeaturedLinkBlock
  | LinkBlock
  | ProductListBlock
  | ProductGridBlock
  | VideoEmbedBlock
  | NewsletterBlock
  | FaqBlock
  | DividerBlock;

export interface BioProfile {
  name: string;
  handle: string;
  bio: string;
  avatar: string;
  banner?: string;
  verified?: boolean;
  location?: string;
  roleTag?: string;
  stats?: {
    label: string;
    value: string;
  }[];
  socials: SocialLink[];
  whatsappFab?: {
    label: string;
    url: string;
  };
}

export interface BioPageData {
  slug: string;
  profile: BioProfile;
  theme: ThemeConfig;
  blocks: BioBlock[];
  seo: {
    title: string;
    description: string;
  };
  showBranding?: boolean;
  navPages?: {
    slug: string;
    label: string;
    isHome: boolean;
  }[];
}
