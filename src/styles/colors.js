// src/styles/colors.js
// Aapurti Agri-business colors, matched to the logo (olive + wheat gold)
// Designed for modern dashboards, marketing pages, and data-heavy UI
// 60–30–10 rule strictly enforced

export const COLORS = {
  // ─────────────────────────────────────────
  // 60% — NEUTRAL FOUNDATION (UX & Readability)
  // ─────────────────────────────────────────
  white: "#FFFFFF", // Primary background
  surface: "#FAF9F3", // Page sections, cards
  surfaceMuted: "#F1EFE3", // Tables, dividers, hover states

  textPrimary: "#26260F", // Headings (near-black, high contrast)
  textSecondary: "#4A4A36", // Body text, labels
  textMuted: "#6B6B55", // Helper text, metadata

  borderLight: "#E7E4D3", // Subtle borders
  borderStrong: "#D3CFB8",

  // ─────────────────────────────────────────
  // 30% — BRAND & STRUCTURE (Agriculture + Tech)
  // ─────────────────────────────────────────
  brandGreen: "#565524", // Primary brand color (deep agri green)
  brandGreenSoft: "#ECEBD8", // Pills, highlights, badges

  techBlueGray: "#3A3A18", // Navigation, icons, data emphasis
  techBlueSoft: "#F0EFE2", // Charts background, panels

  earthBrown: "#86691F", // Footers, separators, premium sections
  earthBrownSoft: "#F5EDD3",

  // ─────────────────────────────────────────
  // 10% — ACCENTS & ACTION (Used Sparingly)
  // ─────────────────────────────────────────
  accentPrimary: "#D9B81F", // CTA buttons (gold, premium)
  accentHover: "#C2A318",

  link: "#6F5718", // Links & interactive text
  linkHover: "#565524",

  // ─────────────────────────────────────────
  // STATUS / FEEDBACK (Dashboards & Forms)
  // ─────────────────────────────────────────
  success: "#16A34A",
  successSoft: "#DCFCE7",

  warning: "#F59E0B",
  warningSoft: "#FEF3C7",

  error: "#DC2626",
  errorSoft: "#FEE2E2",

  info: "#0284C7",
  infoSoft: "#E0F2FE",
};

// Centralized theme aliases (use everywhere)
export const THEME = {
  background: COLORS.surface,
  card: COLORS.white,

  heading: COLORS.textPrimary,
  body: COLORS.textSecondary,
  mutedText: COLORS.textMuted,

  primary: COLORS.brandGreen,
  secondary: COLORS.techBlueGray,

  cta: COLORS.accentPrimary,
  ctaHover: COLORS.accentHover,
  ctaText: COLORS.textPrimary, // dark text on gold buttons

  border: COLORS.borderLight,
};

export const FONTS = {
  heading: "'Martel', Georgia, serif",
  body: "'Mukta', system-ui, sans-serif",
};
