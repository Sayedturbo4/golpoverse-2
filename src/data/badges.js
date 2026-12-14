// Badges — copied from the fixed-UI demo (badges + badgeOrder).
// Bought with coins in the badge shop, worn beside the name on
// Profile and in the drawer header. One badge equipped at a time:
// buying equips it, tapping an owned badge equips it (tapping the
// equipped one takes it off again). Premium reader starts owned
// and equipped, like the demo.
export const BADGES = [
  { id: 'verified', price: 200 },
  { id: 'premium', price: 300 },
  { id: 'bookworm', price: 120 },
  { id: 'early', price: 180 },
];

export const BADGE_ORDER = ['verified', 'premium', 'bookworm', 'early'];

export function defaultBadges() {
  return {
    verified: { owned: false, equipped: false },
    premium: { owned: true, equipped: true },
    bookworm: { owned: false, equipped: false },
    early: { owned: false, equipped: false },
  };
}

export function badgePrice(id) {
  const b = BADGES.find((x) => x.id === id);
  return b ? b.price : 0;
}

// String key for the badge's display name (premium uses premiumReader).
export function badgeNameKey(id) {
  if (id === 'premium') return 'premiumReader';
  if (id === 'early') return 'earlyReader';
  return id; // 'verified' | 'bookworm' — keys exist in strings.js
}

// String key for the badge's description.
export function badgeSubKey(id) {
  if (id === 'premium') return 'premiumSub';
  if (id === 'early') return 'earlySub';
  return `${id}Sub`; // 'verifiedSub' | 'bookwormSub'
}
