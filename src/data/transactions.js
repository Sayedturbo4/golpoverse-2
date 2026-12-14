// Coin transactions — copied from the fixed-UI demo (txns).
// The seed rows reconcile EXACTLY to the 250-coin balance:
//   purchases +501 +100 = +601; gift in +100 = +701;
//   gift out −61 = +640; unlocks −50 −40 = +550; badge −300 = 250.
// Types: purchase (pack, usd, GPA id), gift (dir in/out, user, GFT id),
// spent (kind unlock/badge, title or badge id). New entries are added
// when the user buys a pack, sends a gift, unlocks a chapter, or
// buys a badge (see AppContext.addTxn).
export const SEED_TXNS = [
  { type: 'spent', kind: 'unlock', title: 'চাঁদের আলোয় শেষ ট্রেন', amt: -50, date: '13 Dec 2026 · 10:24 PM' },
  { type: 'gift', dir: 'in', user: 'golpo.reader', amt: 100, id: 'GFT-8841207', date: '12 Dec 2026 · 8:05 PM' },
  { type: 'purchase', pack: 501, usd: 5.01, amt: 501, id: 'GPA.3312-8841-2207-45196', date: '12 Dec 2026 · 7:58 PM' },
  { type: 'gift', dir: 'out', user: 'rahat', amt: -61, id: 'GFT-7710934', date: '10 Dec 2026 · 9:17 PM' },
  { type: 'spent', kind: 'unlock', title: 'নদীর ধারে ছোট্ট বাড়ি', amt: -40, date: '5 Dec 2026 · 11:02 PM' },
  { type: 'spent', kind: 'badge', badge: 'premium', amt: -300, date: '3 Dec 2026 · 6:44 PM' },
  { type: 'purchase', pack: 100, usd: 1.0, amt: 100, id: 'GPA.7710-3358-9012-66420', date: '1 Dec 2026 · 4:31 PM' },
];

// Demo date stamp: "14 Dec 2026 · 10:24 PM".
export function nowStamp(d = new Date()) {
  const mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let h = d.getHours();
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  const m = String(d.getMinutes()).padStart(2, '0');
  return `${d.getDate()} ${mo[d.getMonth()]} ${d.getFullYear()} · ${h}:${m} ${ap}`;
}

// Real Google Play order ids look like GPA.1234-5678-9012-34567.
// Demo purchases use the same shape (billing is demo mode).
export function genTrxId() {
  const g = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join('');
  return `GPA.${g(4)}-${g(4)}-${g(4)}-${g(5)}`;
}

export function genGiftId() {
  return `GFT-${Math.floor(1000000 + Math.random() * 9000000)}`;
}

// Totals for the Coin History header (demo txnTotals).
export function txnTotals(txns) {
  let bought = 0;
  let usd = 0;
  let spent = 0;
  let giftIn = 0;
  (txns || []).forEach((tx) => {
    if (tx.type === 'purchase') { bought += tx.amt; usd += tx.usd || 0; }
    else if (tx.type === 'spent') spent += Math.abs(tx.amt);
    else if (tx.type === 'gift' && tx.dir === 'in') giftIn += tx.amt;
  });
  return { bought, usd, spent, giftIn };
}
