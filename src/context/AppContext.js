import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Linking } from 'react-native';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  updateProfile as updateFirebaseProfile,
  sendPasswordResetEmail,
  confirmPasswordReset,
  verifyPasswordResetCode,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, FIREBASE_CONFIGURED } from '../firebase/config';
import { checkUsernameAvailable } from '../data/users';
import { SEED_TXNS, nowStamp, txnTotals } from '../data/transactions';
import { BADGES, defaultBadges } from '../data/badges';
import { translate } from '../utils/strings';
import { getColors, COIN_STYLE_KEYS } from '../utils/theme';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

const DEFAULT_SETTINGS = {
  fontSize: 'Medium', // Small | Medium | Large
  readingMode: 'Light', // Light | Dark | Old Book
  notifications: true,
  wifiOnly: true,
  language: 'en', // 'en' | 'bn' — demo T.en / T.bn
  theme: 'dark', // 'dark' | 'light' — demo night green / soft off-white
  coinStyle: 'sage', // 'sage' | 'pearl' | 'gold' — demo coin style
  twoFactor: false,
};

const DEMO_USER = {
  name: 'Golpo Reader',
  username: 'golpo.reader',
  email: 'golpo.reader@example.com',
  phone: '',
  photo: null,
  coins: 250,
  bio: '',
  address: 'Dhaka',
  cover: 'night', // preset key — see src/data/covers.js
  coverUri: null, // gallery-uploaded cover (cover === 'custom')
  badges: defaultBadges(), // premium owned + equipped, like the demo
};

const STATE_KEY = 'golpoverse-state-v1';
const USERNAME_MAP_KEY = 'golpoverse-username-map-v1';
const profileKey = (uid) => `golpoverse-profile-${uid}`;

function firebaseErrorMessage(e) {
  const code = e && e.code ? String(e.code) : '';
  if (code === 'auth/user-not-found' || code === 'auth/wrong-password' || code === 'auth/invalid-credential') return 'Wrong email or password.';
  if (code === 'auth/invalid-email') return 'That email address is not valid.';
  if (code === 'auth/email-already-in-use') return 'An account with this email already exists — log in instead.';
  if (code === 'auth/weak-password') return 'Choose a stronger password — at least 6 characters.';
  if (code === 'auth/too-many-requests') return 'Too many attempts — wait a little and try again.';
  if (code === 'auth/network-request-failed') return 'Check your internet and try again.';
  if (code === 'auth/operation-not-allowed') return 'Email login is not enabled for this app yet.';
  return 'Something went wrong — try again.';
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [unlocks, setUnlocks] = useState({}); // storyId -> { forever, until }
  const [library, setLibrary] = useState(['city-of-fog', 'moonlight']);
  const [chaptersRead, setChaptersRead] = useState(12);
  const [loaded, setLoaded] = useState(false);
  const [pending2FA, setPending2FA] = useState(false);
  const [pendingAuth, setPendingAuth] = useState(null);
  const [toastMsg, setToastMsg] = useState(null);
  const [lastTab, setLastTab] = useState('Home');
  const [resetCode, setResetCode] = useState(null); // oobCode if a reset deep link opens the app
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Coin transactions — demo seed rows reconcile exactly to 250 coins.
  const [txns, setTxns] = useState(SEED_TXNS);
  const toastTimer = useRef(null);

  const theme = settings.theme === 'light' ? 'light' : 'dark';
  const coinStyle = COIN_STYLE_KEYS.includes(settings.coinStyle) ? settings.coinStyle : 'sage';
  const colors = getColors(theme, coinStyle);
  const t = (key) => translate(settings.language, key);

  // Dark-glass toast (demo .toast), auto-hides after 2.6s.
  const showToast = (msg) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToastMsg(msg);
    toastTimer.current = setTimeout(() => setToastMsg(null), 2600);
  };

  const setTheme = (next) => {
    if (next !== 'dark' && next !== 'light') return;
    setSettings((s) => ({ ...s, theme: next }));
  };
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    showToast(translate(settings.language, next === 'light' ? 'themeLightSet' : 'themeDarkSet'));
  };
  const setLanguage = (lang) => {
    if (lang !== 'en' && lang !== 'bn') return;
    setSettings((s) => ({ ...s, language: lang }));
  };
  const setCoinStyle = (style) => {
    if (!COIN_STYLE_KEYS.includes(style)) return;
    setSettings((s) => ({ ...s, coinStyle: style }));
  };
  const openDrawer = () => setDrawerOpen(true);
  const closeDrawer = () => setDrawerOpen(false);

  // ---- coin transactions ---------------------------------------------
  // Newest first, dated like the demo ("14 Dec 2026 · 10:24 PM").
  const addTxn = (tx) => {
    setTxns((prev) => [{ ...tx, date: nowStamp() }, ...prev]);
  };
  const totals = txnTotals(txns);

  // ---- badges ----------------------------------------------------------
  // One badge equipped at a time. Buying equips it; tapping an owned
  // badge equips it; tapping the equipped one takes it off again.
  const equippedBadge = user?.badges
    ? (Object.keys(user.badges).find((id) => user.badges[id]?.owned && user.badges[id]?.equipped) || null)
    : null;

  const buyBadge = (id) => {
    const badge = BADGES.find((b) => b.id === id);
    if (!badge || !user) return { ok: false };
    if (user.badges?.[id]?.owned) return { ok: false, owned: true };
    if (user.coins < badge.price) return { ok: false, notEnough: true };
    const price = badge.price;
    setUser((u) => {
      const next = {};
      Object.keys(u.badges || {}).forEach((k) => { next[k] = { ...u.badges[k], equipped: false }; });
      next[id] = { owned: true, equipped: true };
      return { ...u, coins: u.coins - price, badges: next };
    });
    addTxn({ type: 'spent', kind: 'badge', badge: id, amt: -price });
    return { ok: true };
  };

  const equipBadge = (id) => {
    if (!user?.badges?.[id]?.owned) return;
    const was = !!user.badges[id].equipped;
    setUser((u) => {
      const next = {};
      Object.keys(u.badges || {}).forEach((k) => { next[k] = { ...u.badges[k], equipped: false }; });
      if (!was) next[id] = { ...next[id], equipped: true };
      return { ...u, badges: next };
    });
  };

  const setCover = (key, uri = null) => {
    if (!user) return;
    setUser((u) => ({ ...u, cover: key, coverUri: uri }));
  };

  // ---- local helpers -------------------------------------------------
  const loadUsernameMap = async () => {
    try {
      const raw = await AsyncStorage.getItem(USERNAME_MAP_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  };
  const saveUsernameMap = async (map) => {
    try { await AsyncStorage.setItem(USERNAME_MAP_KEY, JSON.stringify(map)); } catch (e) {}
  };
  const saveProfile = async (uid, profile) => {
    try { await AsyncStorage.setItem(profileKey(uid), JSON.stringify(profile)); } catch (e) {}
  };

  // Username -> email. Firestore first (works across devices once the
  // 'usernames' rules allow it), then the on-device map saved at signup.
  const resolveEmailForUsername = async (username) => {
    const u = username.toLowerCase();
    if (db) {
      try {
        const snap = await getDoc(doc(db, 'usernames', u));
        if (snap.exists() && snap.data().email) return snap.data().email;
      } catch (e) { /* Firestore rules may deny — fall through to local map */ }
    }
    const map = await loadUsernameMap();
    return map[u] || null;
  };

  // Real availability check against Firestore (cross-device), on top of
  // the local demo list in checkUsernameAvailable.
  const isUsernameTakenRemote = async (username) => {
    if (!db) return false;
    try {
      const snap = await getDoc(doc(db, 'usernames', username.toLowerCase()));
      return snap.exists();
    } catch (e) { return false; }
  };

  const applyFirebaseUser = async (fbUser) => {
    const uid = fbUser.uid;
    const email = fbUser.email || '';
    let profile = null;
    try {
      const raw = await AsyncStorage.getItem(profileKey(uid));
      if (raw) profile = JSON.parse(raw);
    } catch (e) { /* no saved profile yet */ }
    if (!profile) {
      const base = (email.split('@')[0] || 'golpo.reader').toLowerCase().replace(/[^a-z0-9._]/g, '') || 'golpo.reader';
      profile = { ...DEMO_USER, name: fbUser.displayName || base, username: base, email, coins: 250, uid };
    } else {
      // Merge in any profile fields added since this account was saved
      // (bio / address / cover / badges) so old profiles get the demo
      // defaults instead of rendering without them.
      profile = {
        ...DEMO_USER,
        ...profile,
        bio: profile.bio ?? '',
        address: profile.address ?? 'Dhaka',
        cover: profile.cover ?? 'night',
        coverUri: profile.coverUri ?? null,
        badges: profile.badges || defaultBadges(),
        email: email || profile.email,
        uid,
      };
    }
    setUser(profile);
    return profile;
  };

  // ---- restore -------------------------------------------------------
  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STATE_KEY);
        if (saved) {
          const s = JSON.parse(saved);
          if (s.settings) {
            const st = { ...DEFAULT_SETTINGS, ...s.settings };
            // Migrate old language names ('English'/'Bengali') to codes.
            if (st.language === 'English') st.language = 'en';
            if (st.language === 'Bengali') st.language = 'bn';
            if (st.language !== 'en' && st.language !== 'bn') st.language = 'en';
            if (st.theme !== 'dark' && st.theme !== 'light') st.theme = 'dark';
            if (!COIN_STYLE_KEYS.includes(st.coinStyle)) st.coinStyle = 'sage';
            setSettings(st);
          }
          if (s.unlocks) setUnlocks(s.unlocks);
          if (s.library) setLibrary(s.library);
          if (typeof s.chaptersRead === 'number') setChaptersRead(s.chaptersRead);
          if (Array.isArray(s.txns) && s.txns.length) setTxns(s.txns);
          // When Firebase is configured the session comes from
          // onAuthStateChanged — never restore the old local demo user,
          // so testers start logged out and create real accounts.
          if (!FIREBASE_CONFIGURED && s.user && s.rememberMe) setUser(s.user);
        }
      } catch (e) { /* first run */ }
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(
      STATE_KEY,
      JSON.stringify({ settings, unlocks, library, chaptersRead, txns, user, rememberMe: !!user }),
    ).catch(() => {});
  }, [settings, unlocks, library, chaptersRead, txns, user, loaded]);

  // Keep the per-uid profile (name / username / coins) saved.
  useEffect(() => {
    if (!loaded || !user?.uid) return;
    AsyncStorage.setItem(profileKey(user.uid), JSON.stringify(user)).catch(() => {});
  }, [user, loaded]);

  // Firebase session: restore on launch, clear on sign-out.
  useEffect(() => {
    if (!FIREBASE_CONFIGURED || !auth) return undefined;
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) { applyFirebaseUser(fbUser); }
      else { setUser((u) => (u && u.uid ? null : u)); }
    });
    return unsub;
  }, []);

  // Capture a password-reset deep link (golpoverse://reset?oobCode=...)
  // so the in-app "set new password" step can complete with Firebase.
  useEffect(() => {
    const handle = (url) => {
      if (!url) return;
      const m = String(url).match(/oobCode=([^&]+)/);
      if (m) setResetCode(decodeURIComponent(m[1]));
    };
    Linking.getInitialURL().then(handle).catch(() => {});
    const sub = Linking.addEventListener('url', ({ url }) => handle(url));
    return () => sub.remove();
  }, []);

  // ---- auth ----------------------------------------------------------
  const login = async ({ identifier, password }) => {
    const id = (identifier || '').trim();
    if (!id || !password) return { ok: false, message: 'Enter your username, phone or email and password.' };
    if (password.length < 6) return { ok: false, message: 'Password must be at least 6 characters.' };
    if (FIREBASE_CONFIGURED && auth) {
      try {
        let email = id;
        if (!id.includes('@')) {
          email = await resolveEmailForUsername(id);
          if (!email) return { ok: false, message: 'No account with this username — log in with your email.' };
        }
        const cred = await signInWithEmailAndPassword(auth, email, password);
        if (settings.twoFactor) {
          // Demo 2FA gate: the Firebase session is already open; the
          // 6-digit code only unlocks the local profile (demo-grade).
          setPendingAuth({ uid: cred.user.uid, email });
          setPending2FA(true);
          return { needs2FA: true };
        }
        await applyFirebaseUser(cred.user);
        setPending2FA(false);
        return { ok: true };
      } catch (e) {
        return { ok: false, message: firebaseErrorMessage(e) };
      }
    }
    // No Firebase configured — local demo login (old behaviour).
    if (settings.twoFactor) {
      setPending2FA(true);
      return { needs2FA: true };
    }
    const name = id.includes('@') ? 'Golpo Reader' : id;
    setUser({ ...DEMO_USER, name, username: DEMO_USER.username, email: id.includes('@') ? id : DEMO_USER.email });
    setPending2FA(false);
    return { ok: true };
  };

  const verify2FA = async (code) => {
    if (String(code).trim().length !== 6) return { ok: false, message: 'Enter the 6-digit code.' };
    if (pendingAuth) {
      const pa = pendingAuth;
      setPendingAuth(null);
      setPending2FA(false);
      if (auth?.currentUser) await applyFirebaseUser(auth.currentUser);
      else setUser({ ...DEMO_USER, email: pa.email });
      return { ok: true };
    }
    setUser(DEMO_USER);
    setPending2FA(false);
    return { ok: true };
  };

  const signUp = async ({ name, username, email, password }) => {
    const check = checkUsernameAvailable(username);
    if (check.state !== 'available') {
      const u = username.trim().toLowerCase();
      return { ok: false, message: check.state === 'taken' ? `@${u} ${check.message} @${u}.reads` : check.message };
    }
    const uname = username.trim().toLowerCase();
    const mail = (email || '').trim();
    if (!name.trim() || !mail || !password) return { ok: false, message: 'Fill in name, email and password.' };
    if (!mail.includes('@')) return { ok: false, message: 'Enter a valid email address.' };
    if (password.length < 6) return { ok: false, message: 'Password must be at least 6 characters.' };
    // Real cross-device check: the username may be taken in Firestore
    // even if it is free in the local demo list.
    if (await isUsernameTakenRemote(uname)) {
      return { ok: false, message: `@${uname} is already taken — try @${uname}.reads` };
    }
    if (FIREBASE_CONFIGURED && auth) {
      try {
        const cred = await createUserWithEmailAndPassword(auth, mail, password);
        const uid = cred.user.uid;
        try { await updateFirebaseProfile(cred.user, { displayName: name.trim() }); } catch (e) {}
        // Username registry for cross-device username login. Best-effort:
        // if Firestore rules deny it, the account is still created.
        if (db) {
          try { await setDoc(doc(db, 'usernames', uname), { email: mail, uid }); } catch (e) {}
        }
        const map = await loadUsernameMap();
        map[uname] = mail;
        await saveUsernameMap(map);
        const profile = { ...DEMO_USER, name: name.trim(), username: uname, email: mail, coins: 250, uid };
        await saveProfile(uid, profile);
        setUser(profile);
        return { ok: true };
      } catch (e) {
        return { ok: false, message: firebaseErrorMessage(e) };
      }
    }
    // No Firebase — local demo signup.
    setUser({ ...DEMO_USER, name: name.trim(), username: uname, email: mail, coins: 250 });
    return { ok: true };
  };

  // Forgot password — REAL Firebase reset email (step 1 of the demo flow).
  const sendPasswordReset = async (email) => {
    if (!auth) return { ok: false, message: 'Email login is not enabled for this app yet.' };
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return { ok: true };
    } catch (e) {
      return { ok: false, message: firebaseErrorMessage(e) };
    }
  };

  // Step 3 of the demo flow — completes only when the reset link opened
  // the app and delivered its oobCode (deep link golpoverse://reset).
  // Otherwise Firebase's own email-link page sets the new password.
  const confirmNewPassword = async (newPassword) => {
    if (!resetCode) return { ok: false, noCode: true };
    try {
      await verifyPasswordResetCode(auth, resetCode);
      await confirmPasswordReset(auth, resetCode, newPassword);
      setResetCode(null);
      return { ok: true };
    } catch (e) {
      return { ok: false, message: firebaseErrorMessage(e) };
    }
  };

  const loginWithDemo = () => {
    setUser({ ...DEMO_USER });
    setPending2FA(false);
    setPendingAuth(null);
    return { ok: true };
  };

  const logout = async () => {
    setUser(null);
    setPending2FA(false);
    setPendingAuth(null);
    if (auth) { try { await signOut(auth); } catch (e) {} }
  };

  const updateProfile = async ({ name, username, photo, email, bio, address, cover, coverUri }) => {
    if (!user) return;
    const next = {
      ...user,
      name: name ?? user.name,
      username: username ?? user.username,
      photo: photo ?? user.photo,
      email: email ?? user.email,
      bio: bio ?? user.bio ?? '',
      address: address ?? user.address ?? 'Dhaka',
      cover: cover ?? user.cover ?? 'night',
      coverUri: coverUri !== undefined ? coverUri : (user.coverUri ?? null),
    };
    setUser(next);
    if (next.uid) await saveProfile(next.uid, next);
    if (auth?.currentUser && name && name !== user.name) {
      try { await updateFirebaseProfile(auth.currentUser, { displayName: name }); } catch (e) {}
    }
  };

  const addCoins = (n) => setUser((u) => (u ? { ...u, coins: u.coins + n } : u));
  const spendCoins = (n) => {
    if (!user || user.coins < n) return false;
    setUser((u) => ({ ...u, coins: u.coins - n }));
    return true;
  };

  const unlockWithCoins = (story) => {
    if (!spendCoins(story.unlockCoins)) return false;
    setUnlocks((prev) => ({ ...prev, [story.id]: { until: Date.now() + 7 * 86400000 } }));
    addTxn({ type: 'spent', kind: 'unlock', title: story.title, amt: -story.unlockCoins });
    return true;
  };
  const buyForever = (story) => {
    setUnlocks((prev) => ({ ...prev, [story.id]: { forever: true } }));
  };
  const addToLibrary = (id) => setLibrary((l) => (l.includes(id) ? l : [...l, id]));

  const updateSettings = (patch) => setSettings((s) => ({ ...s, ...patch }));

  return (
    <AppContext.Provider
      value={{
        loaded, user, settings, unlocks, library, chaptersRead, pending2FA,
        theme, colors, t, showToast, toastMsg, setTheme, toggleTheme,
        setLanguage, lastTab, setLastTab, resetCode,
        coinStyle, setCoinStyle,
        drawerOpen, openDrawer, closeDrawer,
        txns, addTxn, totals, buyBadge, equipBadge, equippedBadge, setCover,
        login, verify2FA, signUp, loginWithDemo, logout, updateProfile,
        sendPasswordReset, confirmNewPassword, isUsernameTakenRemote,
        addCoins, spendCoins, unlockWithCoins, buyForever, addToLibrary,
        updateSettings, setChaptersRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
