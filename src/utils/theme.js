// Design tokens — copied from the fixed-UI demo.
// Dark = demo night green (#0D2B1A base, NightScene SVG behind everything).
// Light = demo's .screen.light palette: soft off-white / cream with a sage
// tint (#fdfbf4 -> #f4f6ec -> #eaf1e2), soft dark green-grey text — never
// harsh white, never black text. Both palettes share the same key names so
// every screen can read `colors` from context and re-skin instantly.
// Toasts stay dark-glass in BOTH themes (demo .toast has no light override).
export const DARK = {
  name: 'dark',
  bg: '#0D2B1A',
  bgDeep: '#081D10',
  surface: 'rgba(255,255,255,0.08)',
  surfaceStrong: 'rgba(255,255,255,0.10)',
  card: 'rgba(24,62,44,0.68)',
  rim: 'rgba(255,255,255,0.15)',
  rimSoft: 'rgba(255,255,255,0.09)',
  text: '#FFFFFF',
  textSoft: '#EEF6F0',
  muted: '#B7CDC0',
  faint: '#93B39F',
  gold: '#D8B968',
  goldBright: '#E8C476',
  goldSoft: '#E7D09C',
  goldText: '#6D5118',
  goldBorder: 'rgba(232,196,118,0.30)',
  green: '#2A9A63',
  greenDeep: '#1D4630',
  greenSoft: 'rgba(87,201,138,0.13)',
  greenBorder: 'rgba(87,201,138,0.28)',
  sage: '#6B9071',
  pale: '#AEC3B0',
  cream: '#E3EED4',
  danger: '#E8A0A0',
  dangerText: '#B94A32',
  success: '#9ED6A5',
  successText: '#1F7A4E',
  pillActive: 'rgba(188,230,172,0.40)',
  tabBar: 'rgba(13,43,26,0.97)',
  tabInactive: 'rgba(238,245,233,0.72)',
  chipOnBg: '#1D4630',
  chipOnText: '#FFFFFF',
  priceBg: 'rgba(87,201,138,0.15)',
  priceText: '#1D4630',
  packSelBorder: 'rgba(232,196,118,0.80)',
  packSelBg: 'rgba(232,196,118,0.18)',
  inputBg: 'rgba(255,255,255,0.08)',
  placeholder: 'rgba(238,245,233,0.55)',
  switchOff: '#CBD8CC',
  dotOff: 'rgba(255,255,255,0.25)',
  dotOn: '#C79A3D',
  rankStroke: 'rgba(232,196,118,0.90)',
  star: '#E8C476',
  badgeFreeBg: 'rgba(87,201,138,0.92)',
  badgeFreeText: '#06281A',
  badgeLockBg: 'rgba(8,30,19,0.62)',
  badgeLockText: '#E8C476',
  headerBtnBg: 'rgba(255,255,255,0.08)',
  headerBtnBorder: 'rgba(255,255,255,0.13)',
  headerBtnText: '#E8C476',
  contBg: 'rgba(87,201,138,0.13)',
  contBorder: 'rgba(87,201,138,0.28)',
  contText: '#FFFFFF',
  contMuted: '#A9C6B3',
  contPlay: '#7FE0AB',
  shadow: '#000000',
};

export const LIGHT = {
  name: 'light',
  // Demo light screen: linear-gradient(180deg,#f6f8f1,#eff3ea 48%,#e7efe3).
  // React Native has no CSS gradient — the solid midpoint reads the same.
  // Text is soft dark green-grey (#36483c), never black; borders are soft
  // sage, contrast stays low so long reading stays comfortable.
  bg: '#EFF3EA',
  bgDeep: '#E7EFE3',
  surface: 'rgba(251,252,248,0.88)',
  surfaceStrong: 'rgba(251,252,248,0.92)',
  card: 'rgba(251,252,248,0.88)',
  rim: 'rgba(105,135,112,0.18)',
  rimSoft: 'rgba(105,135,112,0.13)',
  text: '#36483C',
  textSoft: '#36483C',
  muted: '#5F7561',
  faint: '#82957F',
  gold: '#9A741F',
  goldBright: '#C79A3D',
  goldSoft: '#E8C476',
  goldText: '#7C5511',
  goldBorder: 'rgba(154,116,31,0.45)',
  green: '#2A9A63',
  greenDeep: '#1D4630',
  greenSoft: 'rgba(87,201,138,0.15)',
  greenBorder: 'rgba(42,154,99,0.35)',
  sage: '#6D8A77',
  pale: '#87A18F',
  cream: '#FDFBF4',
  danger: '#B94A32',
  dangerText: '#B94A32',
  success: '#1F7A4E',
  successText: '#1F7A4E',
  pillActive: 'rgba(87,201,138,0.20)',
  tabBar: 'rgba(251,252,248,0.97)',
  tabInactive: '#6D8A77',
  chipOnBg: '#D9E7D6',
  chipOnText: '#36483C',
  priceBg: 'rgba(87,201,138,0.15)',
  priceText: '#1D4630',
  packSelBorder: 'rgba(154,116,31,0.80)',
  packSelBg: 'rgba(232,196,118,0.18)',
  inputBg: 'rgba(251,252,248,0.92)',
  placeholder: '#97A894',
  switchOff: '#CBD8CC',
  dotOff: 'rgba(90,115,98,0.22)',
  dotOn: '#8FAE8D',
  rankStroke: 'rgba(154,116,31,0.95)',
  star: '#9A741F',
  badgeFreeBg: 'rgba(87,201,138,0.92)',
  badgeFreeText: '#06281A',
  badgeLockBg: 'rgba(8,30,19,0.62)',
  badgeLockText: '#E8C476',
  headerBtnBg: 'rgba(251,252,248,0.90)',
  headerBtnBorder: 'rgba(105,135,112,0.20)',
  headerBtnText: '#4A6353',
  contBg: 'rgba(251,252,248,0.88)',
  contBorder: 'rgba(105,135,112,0.13)',
  contText: '#36483C',
  contMuted: '#5F7561',
  contPlay: '#4E8A63',
  shadow: '#173D27',
};

// Coin styles — copied from the fixed-UI demo's CSS variables
// (.screen --coin-*). Sage is the default: soft sage-green disc, sharp
// deep-green "G" (#173d27), clear ring, legible even at 20px, no gold
// glare. Pearl and Soft gold got the same sharper treatment.
// buy1/buy2 = Buy-button gradient, buyTx = its text, accent = the
// coin-coloured accent used for balances / ranks / selected packs,
// soft = the tinted background for selected cards.
export const COIN_STYLES = {
  sage: {
    a: '#BCD6B7', b: '#94BA95', c: '#6F9A76', d: '#4F7A5C',
    g: '#173D27', rim: 'rgba(38,76,50,0.8)', ring: 'rgba(23,61,39,0.55)',
    buy1: '#C4DCBF', buy2: '#9DBF9C', buyTx: '#2F4F38',
    accent: '#B9D2B6', soft: 'rgba(147,184,148,0.16)',
    // Light-mode text accent: the demo overrides .coinnum to #5a7a5e in
    // light — the pale accent is unreadable on white.
    textAccent: '#5A7A5E',
  },
  pearl: {
    a: '#FBF9F1', b: '#EFECE0', c: '#DDD9CA', d: '#C4C0AE',
    g: '#33513F', rim: 'rgba(84,104,86,0.65)', ring: 'rgba(51,81,63,0.45)',
    buy1: '#F2EFE3', buy2: '#DEDACB', buyTx: '#4C5F52',
    accent: '#E6E2D2', soft: 'rgba(221,217,202,0.22)',
    textAccent: '#4C5F52',
  },
  gold: {
    a: '#ECD9A8', b: '#E0C68C', c: '#CDAE67', d: '#B8944F',
    g: '#5F430E', rim: 'rgba(102,74,20,0.7)', ring: 'rgba(95,67,14,0.5)',
    buy1: '#E7D09C', buy2: '#D5B26A', buyTx: '#6D5118',
    accent: '#E8C476', soft: 'rgba(232,196,118,0.14)',
    textAccent: '#6D5118',
  },
};

export const COIN_STYLE_KEYS = ['sage', 'pearl', 'gold'];

// Backwards-compatible export: the old static palette was the dark one.
export const COLORS = DARK;

export function getColors(theme, coinStyle = 'sage') {
  const base = theme === 'light' ? LIGHT : DARK;
  const coin = COIN_STYLES[coinStyle] || COIN_STYLES.sage;
  // The coin style drives every coin-coloured accent in the app
  // (balances, ranks, selected packs, Buy buttons, header coin pill),
  // in both themes — exactly like the demo's --coin-* variables.
  return {
    ...base,
    gold: theme === 'light' ? coin.textAccent : coin.accent,
    goldBright: coin.accent,
    goldSoft: coin.buy1,
    goldText: coin.buyTx,
    goldBorder: coin.rim,
    packSelBorder: coin.rim,
    packSelBg: coin.soft,
    star: theme === 'light' ? '#8A9A5F' : coin.accent,
    rankStroke: coin.rim,
    headerBtnText: theme === 'light' ? coin.buyTx : coin.accent,
    coin,
  };
}

export const FONT_SIZES = { Small: 15, Medium: 18, Large: 21 };

// Reader — 3-state page modes, calibrated from the main-chat demo
// finals (2026-12-14 23:31): Light is a soft warm greenish paper
// (#e3e8d5, NOT cream), Dark is a softer dark green (#1e3329) with
// near-white crisp text (#eef4ea, no haze), cream paper (#eadbb6)
// ONLY in Old Book mode. The reader defaults to the APP theme
// (Light app -> Light page, Dark app -> Dark page); see ReaderScreen.
export const READER_THEMES = {
  light: { bg: '#E3E8D5', text: '#2B3A2E', muted: '#5A6B5A' },
  dark: { bg: '#1E3329', text: '#EEF4EA', muted: '#AEC3B0' },
  oldbook: { bg: '#EADBB6', text: '#372A16', muted: '#7A6A4A' },
};

export const LANGUAGES = ['English', 'Bengali'];
