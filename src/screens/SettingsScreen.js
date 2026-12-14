// Settings — demo viewSettings: back header, Theme card (Dark / Light
// option buttons), Language card (English / বাংলা), menu rows for
// Email / Password / 2FA, Notifications / Reading, version line.
// The demo's rows are plain rows; here Email / Password open the real
// Firebase flows (verification link / re-auth + update), 2FA keeps the
// demo-grade setup (QR + setup key + backup codes) until real TOTP
// lands, Reading opens font-size + reading-mode options. Theme and
// language apply instantly and persist (AsyncStorage via context).
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword, verifyBeforeUpdateEmail } from 'firebase/auth';
import { auth, FIREBASE_CONFIGURED } from '../firebase/config';
import { useApp } from '../context/AppContext';
import { translate } from '../utils/strings';
import { MoonIcon, SunIcon, LangIcon, MailIcon, ShieldIcon, BellIcon, SettingsIcon, QrIcon, GoldCoin } from '../components/Icon';
import { COIN_STYLE_KEYS } from '../utils/theme';
import { GlassButton, Press } from '../components/Glass';
import TabBar from '../components/TabBar';

function strength(pw) {
  let s = 0;
  if (pw.length >= 8) s += 1;
  if (/[A-Z]/.test(pw)) s += 1;
  if (/[0-9]/.test(pw)) s += 1;
  if (/[^A-Za-z0-9]/.test(pw)) s += 1;
  return s;
}

export default function SettingsScreen({ navigation }) {
  const { user, settings, updateSettings, t, colors: c, showToast, setTheme, setLanguage, theme, lastTab, coinStyle, setCoinStyle } = useApp();
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(null); // 'email' | 'password' | '2fa' | 'reading'
  const [newEmail, setNewEmail] = useState('');
  const [emailMsg, setEmailMsg] = useState('');
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [twoFASetup, setTwoFASetup] = useState(false);
  const [twoFACode, setTwoFACode] = useState('');
  const [backupCodes, setBackupCodes] = useState([]);
  const [twoFAMsg, setTwoFAMsg] = useState('');

  const pickTheme = (next) => {
    if (theme === next) return;
    setTheme(next);
    showToast(translate(settings.language, next === 'light' ? 'themeLightSet' : 'themeDarkSet'));
  };
  const pickLang = (lang) => {
    if (settings.language === lang) return;
    setLanguage(lang);
    showToast(translate(lang, 'langSet'));
  };
  const pickCoinStyle = (style) => {
    if (coinStyle === style) return;
    setCoinStyle(style);
    showToast(`${t('coinSet')} ${t(style)}`);
  };

  const sendEmailChange = async () => {
    if (!newEmail.includes('@')) { setEmailMsg('Enter a valid email address.'); return; }
    if (FIREBASE_CONFIGURED && auth?.currentUser) {
      try {
        await verifyBeforeUpdateEmail(auth.currentUser, newEmail.trim());
        setEmailMsg(`A verification link was sent to ${newEmail}. Tap it to finish changing your email.`);
      } catch (e) {
        setEmailMsg(e.code === 'auth/requires-recent-login' ? 'Log out and log in again, then try changing your email.' : 'Something went wrong — try again.');
      }
      return;
    }
    updateProfile({ email: newEmail.trim() });
    setEmailMsg(`Email changed to ${newEmail}.`);
  };

  const changePassword = async () => {
    if (strength(newPw) < 2) { setPwMsg('Choose a stronger password — 8+ characters, a capital letter and a number.'); return; }
    if (FIREBASE_CONFIGURED && auth?.currentUser) {
      try {
        const cred = EmailAuthProvider.credential(auth.currentUser.email, currentPw);
        await reauthenticateWithCredential(auth.currentUser, cred);
        await updatePassword(auth.currentUser, newPw);
        setPwMsg('Password changed just now.');
        setCurrentPw(''); setNewPw('');
      } catch (e) {
        setPwMsg(e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential' ? 'Current password is wrong.' : 'Something went wrong — try again.');
      }
      return;
    }
    setPwMsg('Password changed just now.');
    setCurrentPw(''); setNewPw('');
  };

  const enable2FA = () => {
    if (twoFACode.trim().length !== 6) { setTwoFAMsg('Enter the 6-digit code from your authenticator app.'); return; }
    updateSettings({ twoFactor: true });
    setBackupCodes(Array.from({ length: 8 }, () => Math.random().toString(36).slice(2, 8).toUpperCase()));
    setTwoFAMsg('Two-factor authentication is ON. Keep your backup codes safe.');
  };

  const row = (iconNode, bg, label, sub, onPress, right) => (
    <Press onPress={onPress} style={[styles.mrow, { borderBottomColor: c.rimSoft }]}>
      <View style={[styles.mi, { backgroundColor: bg }]}>{iconNode}</View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.mrowTitle, { color: c.text }]}>{label}</Text>
        {sub ? <Text style={[styles.mrowSub, { color: c.faint }]}>{sub}</Text> : null}
      </View>
      {right || <Text style={[styles.chev, { color: c.faint }]}>›</Text>}
    </Press>
  );

  const pwStrength = strength(newPw);
  const strengthLabel = ['Very weak', 'Weak', 'Okay', 'Good', 'Strong'][pwStrength];

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: 120 }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.backHead}>
          <TouchableOpacity onPress={() => navigation.goBack()}><Text style={[styles.back, { color: c.muted }]}>‹</Text></TouchableOpacity>
          <Text style={[styles.backTitle, { color: c.text }]}>{t('settings')}</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Theme */}
        <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.rim }]}>
          <View style={styles.cardHead}>
            <View style={[styles.mi, { backgroundColor: '#1D4630' }]}><MoonIcon size={19} color="#FFFFFF" /></View>
            <View>
              <Text style={[styles.cardTitle, { color: c.text }]}>{t('theme')}</Text>
              <Text style={[styles.cardSub, { color: c.faint }]}>{t('themeSub')}</Text>
            </View>
          </View>
          <View style={styles.optRow}>
            <Press onPress={() => pickTheme('dark')} outerStyle={{ flex: 1 }} style={[styles.opt, { backgroundColor: c.inputBg, borderColor: theme === 'dark' ? 'rgba(42,154,99,0.8)' : c.rim }]}>
              <MoonIcon size={17} color={c.text} />
              <Text style={[styles.optText, { color: c.text }]}>{t('darkTheme')}</Text>
              <Text style={[styles.optSub, { color: theme === 'dark' ? c.success : c.faint }]}>{theme === 'dark' ? t('currentLang') : t('darkThemeSub')}</Text>
            </Press>
            <Press onPress={() => pickTheme('light')} outerStyle={{ flex: 1 }} style={[styles.opt, { backgroundColor: c.inputBg, borderColor: theme === 'light' ? 'rgba(42,154,99,0.8)' : c.rim }]}>
              <SunIcon size={17} color={c.text} />
              <Text style={[styles.optText, { color: c.text }]}>{t('lightTheme')}</Text>
              <Text style={[styles.optSub, { color: theme === 'light' ? c.success : c.faint }]}>{theme === 'light' ? t('currentLang') : t('lightThemeSub')}</Text>
            </Press>
          </View>
        </View>

        {/* Language */}
        <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.rim }]}>
          <View style={styles.cardHead}>
            <View style={[styles.mi, { backgroundColor: '#2A9A63' }]}><LangIcon size={19} color="#FFFFFF" /></View>
            <View>
              <Text style={[styles.cardTitle, { color: c.text }]}>{t('language')}</Text>
              <Text style={[styles.cardSub, { color: c.faint }]}>{t('languageSub')}</Text>
            </View>
          </View>
          <View style={styles.optRow}>
            <Press onPress={() => pickLang('en')} outerStyle={{ flex: 1 }} style={[styles.opt, { backgroundColor: c.inputBg, borderColor: settings.language === 'en' ? 'rgba(42,154,99,0.8)' : c.rim }]}>
              <Text style={[styles.optText, { color: c.text }]}>{t('english')}</Text>
              <Text style={[styles.optSub, { color: settings.language === 'en' ? c.success : c.faint }]}>{settings.language === 'en' ? t('currentLang') : 'English UI'}</Text>
            </Press>
            <Press onPress={() => pickLang('bn')} outerStyle={{ flex: 1 }} style={[styles.opt, { backgroundColor: c.inputBg, borderColor: settings.language === 'bn' ? 'rgba(42,154,99,0.8)' : c.rim }]}>
              <Text style={[styles.optText, { color: c.text }]}>{t('bengaliName')}</Text>
              <Text style={[styles.optSub, { color: settings.language === 'bn' ? c.success : c.faint }]}>{settings.language === 'bn' ? t('currentLang') : 'Bangla UI'}</Text>
            </Press>
          </View>
        </View>

        {/* Coin style — demo .coinstyle (Sage / Pearl / Soft gold) */}
        <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.rim }]}>
          <View style={styles.cardHead}>
            <View style={[styles.mi, { backgroundColor: '#54655A' }]}><GoldCoin size={19} variant="sage" /></View>
            <View>
              <Text style={[styles.cardTitle, { color: c.text }]}>{t('coinStyle')}</Text>
              <Text style={[styles.cardSub, { color: c.faint }]}>{t('coinStyleSub')}</Text>
            </View>
          </View>
          <View style={styles.optRow}>
            {COIN_STYLE_KEYS.map((key) => (
              <Press
                key={key}
                onPress={() => pickCoinStyle(key)}
                outerStyle={{ flex: 1 }}
                style={[styles.opt, { backgroundColor: c.inputBg, borderColor: coinStyle === key ? 'rgba(42,154,99,0.8)' : c.rim }]}
              >
                <GoldCoin size={30} variant={key} />
                <Text style={[styles.optText, { color: c.text }]}>{t(key)}</Text>
                <Text style={[styles.optSub, { color: coinStyle === key ? c.success : c.faint }]}>{coinStyle === key ? t('currentLang') : t(`${key}Sub`)}</Text>
              </Press>
            ))}
          </View>
        </View>

        {/* Account rows */}
        <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.rim, paddingHorizontal: 14 }]}>
          {row(<MailIcon size={19} color="#FFFFFF" />, '#3578BD', t('email'), user?.email ? `${user.email} · verified` : t('emailSub'), () => setOpen(open === 'email' ? null : 'email'))}
          {open === 'email' ? (
            <View style={{ paddingVertical: 12 }}>
              <TextInput style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.rim, color: c.text }]} placeholder="New email address" placeholderTextColor={c.placeholder} value={newEmail} onChangeText={setNewEmail} autoCapitalize="none" keyboardType="email-address" />
              <GlassButton title="Send verification link" onPress={sendEmailChange} style={{ marginTop: 10 }} />
              {emailMsg ? <Text style={[styles.msg, { color: c.gold }]}>{emailMsg}</Text> : null}
            </View>
          ) : null}
          {row(<ShieldIcon size={19} color="#FFFFFF" />, '#C79A3D', t('passwordRow'), t('passwordSub'), () => setOpen(open === 'password' ? null : 'password'))}
          {open === 'password' ? (
            <View style={{ paddingVertical: 12 }}>
              <TextInput style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.rim, color: c.text }]} placeholder="Current password" placeholderTextColor={c.placeholder} value={currentPw} onChangeText={setCurrentPw} secureTextEntry />
              <TextInput style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.rim, color: c.text }]} placeholder="New password" placeholderTextColor={c.placeholder} value={newPw} onChangeText={setNewPw} secureTextEntry />
              {newPw ? <Text style={[styles.meta, { color: c.muted }]}>Strength: {strengthLabel} ({pwStrength}/4)</Text> : null}
              <GlassButton title="Change password" onPress={changePassword} style={{ marginTop: 10 }} />
              {pwMsg ? <Text style={[styles.msg, { color: c.gold }]}>{pwMsg}</Text> : null}
            </View>
          ) : null}
          {row(<ShieldIcon size={19} color="#FFFFFF" />, '#AD4A70', t('twofa'), t('twofaSub'), () => setOpen(open === '2fa' ? null : '2fa'))}
          {open === '2fa' ? (
            <View style={{ paddingVertical: 12 }}>
              <View style={styles.switchRow}>
                <Text style={[styles.mrowTitle, { color: c.text }]}>Two-factor authentication</Text>
                <Switch value={settings.twoFactor} onValueChange={(v) => { if (v) setTwoFASetup(true); else { updateSettings({ twoFactor: false }); setBackupCodes([]); } }} />
              </View>
              {twoFASetup && !settings.twoFactor ? (
                <View>
                  <Text style={[styles.meta, { color: c.muted }]}>Scan this QR in your authenticator app (Google Authenticator / Authy). Demo QR placeholder — setup key below also works.</Text>
                  <View style={[styles.qr, { backgroundColor: c.inputBg, borderColor: c.rim }]}>
                    <QrIcon size={64} color={c.text} />
                    <Text style={[styles.meta, { color: c.muted }]}>QR code</Text>
                  </View>
                  <Text style={[styles.meta, { color: c.muted }]}>Setup key: GOLP-OVER-SE12-34</Text>
                  <TextInput style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.rim, color: c.text }]} placeholder="6-digit code from app" placeholderTextColor={c.placeholder} value={twoFACode} onChangeText={setTwoFACode} keyboardType="number-pad" maxLength={6} />
                  <GlassButton title="Turn on 2FA" gold onPress={enable2FA} style={{ marginTop: 10 }} />
                </View>
              ) : null}
              {twoFAMsg ? <Text style={[styles.msg, { color: c.gold }]}>{twoFAMsg}</Text> : null}
              {backupCodes.length ? (
                <View>
                  <Text style={[styles.mrowTitle, { color: c.text, marginTop: 10 }]}>Backup codes (save these)</Text>
                  {backupCodes.map((code) => <Text key={code} style={[styles.meta, { color: c.muted }]}>• {code}</Text>)}
                </View>
              ) : null}
            </View>
          ) : null}
        </View>

        {/* Notifications / Reading */}
        <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.rim, paddingHorizontal: 14 }]}>
          {row(<BellIcon size={19} color="#FFFFFF" />, '#54655A', t('notifications'), t('notifOn'), null,
            <Switch value={settings.notifications} onValueChange={(v) => updateSettings({ notifications: v })} />)}
          {row(<SettingsIcon size={19} color="#FFFFFF" />, '#357A68', t('reading'), t('readingSub'), () => setOpen(open === 'reading' ? null : 'reading'))}
          {open === 'reading' ? (
            <View style={{ paddingVertical: 12 }}>
              <Text style={[styles.mrowTitle, { color: c.text }]}>Default font size</Text>
              <View style={styles.opts}>
                {['Small', 'Medium', 'Large'].map((f) => (
                  <TouchableOpacity key={f} style={[styles.optBtn, { backgroundColor: c.inputBg, borderColor: settings.fontSize === f ? 'rgba(42,154,99,0.8)' : c.rim }]} onPress={() => updateSettings({ fontSize: f })}>
                    <Text style={[styles.optText, { color: c.text }]}>{f}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={[styles.mrowTitle, { color: c.text, marginTop: 14 }]}>Default reading mode</Text>
              <View style={styles.opts}>
                {['Light', 'Dark', 'Old Book'].map((m) => (
                  <TouchableOpacity key={m} style={[styles.optBtn, { backgroundColor: c.inputBg, borderColor: settings.readingMode === m ? 'rgba(42,154,99,0.8)' : c.rim }]} onPress={() => updateSettings({ readingMode: m })}>
                    <Text style={[styles.optText, { color: c.text }]}>{m}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <View style={styles.switchRow}>
                <Text style={[styles.mrowTitle, { color: c.text }]}>Download over Wi-Fi only</Text>
                <Switch value={settings.wifiOnly} onValueChange={(v) => updateSettings({ wifiOnly: v })} />
              </View>
            </View>
          ) : null}
        </View>

        <Text style={[styles.version, { color: c.faint }]}>{t('version')}</Text>
      </ScrollView>
      <TabBar navigation={navigation} active={lastTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 18 },
  backHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { fontSize: 28, fontWeight: '700', paddingHorizontal: 4 },
  backTitle: { fontSize: 17, fontWeight: '800' },
  card: { borderWidth: 1, borderRadius: 22, padding: 16, marginTop: 14 },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  cardTitle: { fontSize: 14.5, fontWeight: '600' },
  cardSub: { fontSize: 11.5, fontWeight: '500', marginTop: 1 },
  mi: { width: 37, height: 37, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  optRow: { flexDirection: 'row', gap: 10, marginTop: 14 },
  opt: { borderWidth: 1, borderRadius: 14, padding: 12, alignItems: 'flex-start', gap: 4 },
  optText: { fontSize: 14, fontWeight: '700' },
  optSub: { fontSize: 11.5, fontWeight: '500' },
  mrow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, borderBottomWidth: 1 },
  mrowTitle: { fontSize: 14.5, fontWeight: '600' },
  mrowSub: { fontSize: 11.5, fontWeight: '500', marginTop: 1 },
  chev: { fontSize: 20, fontWeight: '700' },
  input: { borderWidth: 1, borderRadius: 16, padding: 13, marginTop: 10 },
  msg: { marginTop: 10, lineHeight: 19 },
  meta: { marginTop: 6, lineHeight: 19 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  qr: { alignItems: 'center', borderWidth: 1, borderRadius: 16, padding: 18, marginTop: 10 },
  opts: { flexDirection: 'row', gap: 8, marginTop: 8 },
  optBtn: { flex: 1, borderWidth: 1, borderRadius: 12, paddingVertical: 10, alignItems: 'center' },
  version: { fontSize: 12.5, fontWeight: '500', textAlign: 'center', marginTop: 18 },
});
