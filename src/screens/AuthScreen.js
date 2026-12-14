// Auth — demo viewLogin / viewSignup / viewForgot1-3, exactly as laid out
// in the fixed-UI demo: Peekaboo logo, welcome title, labelled fields,
// Show/Hide password, "Forgot password?" link, gold CTA, switch line.
// Login is REAL Firebase Auth (email or username -> email lookup) — the
// demo's "any password works" behaviour must never come back.
// Forgot password is the demo's 3-step flow wired to Firebase:
//  1. send reset link (sendPasswordResetEmail)
//  2. check inbox (+ resend) — "I opened the link" continues
//  3. set a new password (completes in-app when the reset link opened the
//     app with its oobCode; otherwise Firebase's email-link page sets it).
// The "Continue with demo account" button is kept from the app (the demo
// file itself has no demo-login button — the app's testers rely on it).
import React, { useRef, useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { checkUsernameAvailable } from '../data/users';
import { GlassButton } from '../components/Glass';
import { MailIcon, ShieldIcon, CheckIcon } from '../components/Icon';

const LOGO = require('../../assets/golpoverse-option-2-peekaboo-2-app-icon-512.png');

function PassField({ label, value, onChangeText, placeholder }) {
  const { colors: c, t } = useApp();
  const [show, setShow] = useState(false);
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: c.text }]}>{label}</Text>
      <View style={[styles.inwrap, { backgroundColor: c.inputBg, borderColor: c.rim }]}>
        <TextInput
          style={[styles.input, { color: c.text }]}
          placeholder={placeholder || '••••••••'}
          placeholderTextColor={c.placeholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={!show}
          autoCapitalize="none"
        />
        <TouchableOpacity onPress={() => setShow(!show)}>
          <Text style={[styles.eye, { color: c.gold }]}>{show ? t('hide') : t('show')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Field({ label, value, onChangeText, placeholder, keyboardType, autoCapitalize = 'none' }) {
  const { colors: c } = useApp();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: c.text }]}>{label}</Text>
      <View style={[styles.inwrap, { backgroundColor: c.inputBg, borderColor: c.rim }]}>
        <TextInput
          style={[styles.input, { color: c.text }]}
          placeholder={placeholder}
          placeholderTextColor={c.placeholder}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
        />
      </View>
    </View>
  );
}

function Steps({ n }) {
  const { colors: c } = useApp();
  return (
    <View style={styles.steps}>
      {[1, 2, 3].map((i) => (
        <View key={i} style={[styles.step, { backgroundColor: i <= n ? c.green : c.switchOff }]} />
      ))}
    </View>
  );
}

function BackHead({ title, onBack }) {
  const { colors: c } = useApp();
  return (
    <View style={styles.backHead}>
      <TouchableOpacity onPress={onBack}><Text style={[styles.back, { color: c.muted }]}>‹</Text></TouchableOpacity>
      <Text style={[styles.backTitle, { color: c.text }]}>{title}</Text>
      <View style={{ width: 24 }} />
    </View>
  );
}

export default function AuthScreen({ navigation }) {
  const { login, signUp, loginWithDemo, verify2FA, pending2FA, t, colors: c, showToast, isUsernameTakenRemote } = useApp();
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState('login');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [sugg, setSugg] = useState([]);
  const [remoteTaken, setRemoteTaken] = useState(false);
  const checkSeq = useRef(0);  // Live username check on the RAW value (demo rule: lowercase only).
  // Local list first; when locally available, also ask Firestore so a
  // username taken on another device shows as taken here too.
  const usernameCheck = tab === 'signup' ? checkUsernameAvailable(username) : { state: 'empty' };
  const effectiveCheck = usernameCheck.state === 'available' && remoteTaken
    ? { state: 'taken', message: 'is already taken — try', suggestions: [`${username}.reads`] }
    : usernameCheck;

  const onUsernameChange = (v) => {
    setUsername(v);
    setRemoteTaken(false);
    const local = checkUsernameAvailable(v);
    setSugg(local.state === 'taken' ? local.suggestions || [] : []);
    if (local.state === 'available') {
      const seq = ++checkSeq.current;
      isUsernameTakenRemote(v).then((taken) => {
        if (seq === checkSeq.current) setRemoteTaken(taken);
      });
    }
  };
  const doLogin = async () => {
    if (!identifier.trim() || !password) { setError('Enter your username, phone or email and password.'); return; }
    if (password.length < 6) { setError(t('passShort')); return; }
    setError('');
    setBusy(true);
    const r = await login({ identifier, password });
    setBusy(false);
    if (r && r.ok) showToast(t('welcomeBack'));
    else if (r && !r.needs2FA) setError(r.message || 'Something went wrong — try again.');
  };

  const doVerify2FA = async () => {
    setBusy(true);
    const r = await verify2FA(code);
    setBusy(false);
    if (!r.ok) setError(r.message);
    else showToast(t('welcomeBack'));
  };

  const doSignUp = async () => {
    if (!name.trim() || !email.trim() || !password) { setError(t('fillAll')); return; }
    setError('');
    setBusy(true);
    const r = await signUp({ name, username, email, password });
    setBusy(false);
    if (r && r.ok) showToast(t('accountCreated'));
    else setError(r.message);
  };

  const doDemoLogin = () => {
    setError('');
    loginWithDemo();
    showToast(t('welcomeBack'));
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 24, paddingBottom: 40 }]}
        keyboardShouldPersistTaps="handled"
      >
        <Image source={LOGO} style={styles.logo} />
        <View style={styles.tabs}>
          <TouchableOpacity style={[styles.tab, tab === 'login' && { backgroundColor: c.pillActive }]} onPress={() => setTab('login')}>
            <Text style={[styles.tabText, { color: c.text }]}>{t('login')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, tab === 'signup' && { backgroundColor: c.pillActive }]} onPress={() => setTab('signup')}>
            <Text style={[styles.tabText, { color: c.text }]}>{t('signup')}</Text>
          </TouchableOpacity>
        </View>

        {pending2FA ? (
          <View style={{ width: '100%' }}>
            <Text style={[styles.heading, { color: c.text }]}>{t('auth2fa')}</Text>
            <Text style={[styles.sub, { color: c.muted }]}>{t('auth2faSub')}</Text>
            <Field label={t('code6')} value={code} onChangeText={setCode} placeholder="123456" keyboardType="number-pad" />
            <GlassButton title={busy ? t('authWait') : t('authVerify')} onPress={doVerify2FA} gold />
          </View>
        ) : tab === 'login' ? (
          <View style={{ width: '100%' }}>
            <Text style={[styles.heading, { color: c.text }]}>{t('welcome')}</Text>
            <Text style={[styles.sub, { color: c.muted }]}>{t('welcomeSub')}</Text>
            <Field label={t('userLabel')} value={identifier} onChangeText={setIdentifier} placeholder="sayedhasan" />
            <PassField label={t('passLabel')} value={password} onChangeText={setPassword} />
            <TouchableOpacity onPress={() => navigation.navigate('Forgot1')}>
              <Text style={[styles.forgot, { color: c.gold }]}>{t('forgot')}</Text>
            </TouchableOpacity>
            <GlassButton title={busy ? t('authWait') : t('login')} onPress={doLogin} gold />
            <GlassButton title={t('demoAccount')} onPress={doDemoLogin} style={{ marginTop: 10 }} />
            <View style={styles.switchline}>
              <Text style={{ color: c.muted }}>{t('newHere')} </Text>
              <TouchableOpacity onPress={() => setTab('signup')}>
                <Text style={{ color: c.gold, fontWeight: '700' }}>{t('createAccount')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <View style={{ width: '100%' }}>
            <Text style={[styles.heading, { color: c.text }]}>{t('createTitle')}</Text>
            <Text style={[styles.sub, { color: c.muted }]}>{t('createSub')}</Text>
            <Field label={t('displayName')} value={name} onChangeText={setName} placeholder="Sayed Hasan" autoCapitalize="words" />
            <Field label={t('username')} value={username} onChangeText={onUsernameChange} placeholder={t('usernamePh')} />
            {effectiveCheck.state === 'available' ? (
              <Text style={[styles.hint, { color: c.success }]}>@{username} {t('available')}</Text>
            ) : null}
            {effectiveCheck.state === 'taken' ? (
              <Text style={[styles.hint, { color: c.danger }]}>@{username} {t('taken')} @{username}.reads</Text>
            ) : null}
            {effectiveCheck.state === 'invalid' ? (
              <Text style={[styles.hint, { color: c.danger }]}>{t('usernameRule')}</Text>
            ) : null}
            {sugg.map((s) => (
              <TouchableOpacity key={s} onPress={() => onUsernameChange(s)}>
                <Text style={[styles.sugg, { color: c.gold }]}>Try @{s}</Text>
              </TouchableOpacity>
            ))}
            <Field label={t('email')} value={email} onChangeText={setEmail} placeholder="you@email.com" keyboardType="email-address" />
            <PassField label={t('passLabel')} value={password} onChangeText={setPassword} />
            <GlassButton title={busy ? t('authWait') : t('signup')} onPress={doSignUp} gold style={{ marginTop: 6 }} />
            <View style={styles.switchline}>
              <Text style={{ color: c.muted }}>{t('haveAccount')} </Text>
              <TouchableOpacity onPress={() => setTab('login')}>
                <Text style={{ color: c.gold, fontWeight: '700' }}>{t('login')}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        {error ? <Text style={[styles.error, { color: c.danger }]}>{error}</Text> : null}
        <Text style={[styles.foot, { color: c.faint }]}>Golpoverse v1.0</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// ---- Forgot password, step 1: send the reset link --------------------
export function ForgotStep1({ navigation }) {
  const { t, colors: c, sendPasswordReset } = useApp();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [hint, setHint] = useState('');
  const [busy, setBusy] = useState(false);
  const send = async () => {
    const v = email.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { setHint(t('emailInvalid')); return; }
    setBusy(true);
    const r = await sendPasswordReset(v);
    setBusy(false);
    if (!r.ok) { setHint(r.message); return; }
    navigation.navigate('Forgot2', { email: v });
  };
  return (
    <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: 40 }]} keyboardShouldPersistTaps="handled">
      <BackHead title={t('forgotTitle')} onBack={() => navigation.goBack()} />
      <Steps n={1} />
      <View style={[styles.bigIcon, { backgroundColor: c.greenSoft, borderColor: c.rim }]}>
        <MailIcon size={30} color={c.green} />
      </View>
      <Text style={[styles.centerH, { color: c.text }]}>{t('resetTitle')}</Text>
      <Text style={[styles.centerSub, { color: c.muted }]}>{t('resetSub')}</Text>
      <Field label={t('email')} value={email} onChangeText={(v) => { setEmail(v); setHint(''); }} placeholder="you@email.com" keyboardType="email-address" />
      {hint ? <Text style={[styles.hint, { color: c.danger }]}>{hint}</Text> : null}
      <GlassButton title={busy ? t('authWait') : t('sendReset')} onPress={send} gold />
    </ScrollView>
  );
}

// ---- Forgot password, step 2: check inbox -----------------------------
export function ForgotStep2({ navigation, route }) {
  const { t, colors: c, sendPasswordReset, showToast } = useApp();
  const insets = useSafeAreaInsets();
  const email = route.params?.email || '';
  const resend = async () => {
    if (email) await sendPasswordReset(email);
    showToast(t('resetSent'));
  };
  return (
    <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: 40 }]}>
      <BackHead title={t('forgotTitle')} onBack={() => navigation.goBack()} />
      <Steps n={2} />
      <View style={[styles.bigIcon, { backgroundColor: c.greenSoft, borderColor: c.rim }]}>
        <CheckIcon size={30} color={c.green} />
      </View>
      <Text style={[styles.centerH, { color: c.text }]}>{t('checkInbox')}</Text>
      <Text style={[styles.centerSub, { color: c.muted }]}>
        {t('checkInboxSub').replace('{email}', email)}
      </Text>
      <GlassButton title={t('openedLink')} onPress={() => navigation.navigate('Forgot3', { email })} gold />
      <TouchableOpacity onPress={resend} style={{ marginTop: 14, alignItems: 'center' }}>
        <Text style={{ color: c.gold, fontWeight: '700' }}>{t('resend')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// ---- Forgot password, step 3: set a new password ----------------------
export function ForgotStep3({ navigation }) {
  const { t, colors: c, confirmNewPassword, showToast, resetCode } = useApp();
  const insets = useSafeAreaInsets();
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [hint, setHint] = useState('');
  const [busy, setBusy] = useState(false);
  const save = async () => {
    if (a.length < 6) { setHint(t('passShort')); return; }
    if (a !== b) { setHint(t('passMismatch')); return; }
    setBusy(true);
    const r = await confirmNewPassword(a);
    setBusy(false);
    if (r.ok) {
      showToast(t('passChanged'));
      navigation.navigate('Auth');
      return;
    }
    if (r.noCode) {
      // The reset link opens Firebase's own page in the browser — that page
      // sets the new password. The app cannot set it without the link.
      showToast(t('resetNoCode'));
      navigation.navigate('Auth');
      return;
    }
    setHint(r.message || 'Something went wrong — try again.');
  };
  return (
    <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: 40 }]} keyboardShouldPersistTaps="handled">
      <BackHead title={t('forgotTitle')} onBack={() => navigation.goBack()} />
      <Steps n={3} />
      <View style={[styles.bigIcon, { backgroundColor: c.greenSoft, borderColor: c.rim }]}>
        <ShieldIcon size={30} color={c.green} />
      </View>
      <Text style={[styles.centerH, { color: c.text }]}>{t('newPassTitle')}</Text>
      <Text style={[styles.centerSub, { color: c.muted }]}>{t('newPassSub')}</Text>
      <PassField label={t('newPass')} value={a} onChangeText={setA} />
      <PassField label={t('confirmPass')} value={b} onChangeText={setB} />
      {hint ? <Text style={[styles.hint, { color: c.danger }]}>{hint}</Text> : null}
      {!resetCode ? (
        <Text style={[styles.note, { color: c.faint }]}>{t('resetNoCode')}</Text>
      ) : null}
      <GlassButton title={busy ? t('authWait') : t('saveLogin')} onPress={save} gold />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 20, alignItems: 'center' },
  logo: { width: 96, height: 96, borderRadius: 24, marginTop: 8 },
  tabs: { flexDirection: 'row', borderRadius: 999, padding: 4, marginTop: 20, marginBottom: 18, width: '100%' },
  tab: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 999 },
  tabText: { fontWeight: '700' },
  heading: { fontSize: 22, fontWeight: '800', alignSelf: 'flex-start' },
  sub: { marginTop: 6, marginBottom: 14, lineHeight: 20, alignSelf: 'flex-start' },
  field: { width: '100%', marginBottom: 4 },
  label: { fontWeight: '700', marginTop: 12, marginBottom: 6 },
  inwrap: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 16, paddingHorizontal: 13 },
  input: { flex: 1, paddingVertical: 13, fontSize: 15 },
  eye: { fontWeight: '700', paddingLeft: 10 },
  forgot: { fontWeight: '700', textAlign: 'right', marginVertical: 12 },
  switchline: { flexDirection: 'row', justifyContent: 'center', marginTop: 18 },
  hint: { marginTop: 6, fontWeight: '700', alignSelf: 'flex-start' },
  sugg: { marginTop: 4, alignSelf: 'flex-start' },
  error: { marginTop: 12, textAlign: 'center', fontWeight: '700' },
  foot: { marginTop: 18, fontSize: 12 },
  backHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' },
  back: { fontSize: 28, fontWeight: '700', paddingHorizontal: 4 },
  backTitle: { fontSize: 17, fontWeight: '800' },
  steps: { flexDirection: 'row', gap: 8, marginVertical: 22 },
  step: { width: 34, height: 5, borderRadius: 3 },
  bigIcon: { width: 72, height: 72, borderRadius: 36, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 18 },
  centerH: { fontSize: 21, fontWeight: '800', textAlign: 'center' },
  centerSub: { marginTop: 8, marginBottom: 16, lineHeight: 21, textAlign: 'center' },
  note: { marginTop: 4, marginBottom: 10, lineHeight: 19, textAlign: 'center' },
});
