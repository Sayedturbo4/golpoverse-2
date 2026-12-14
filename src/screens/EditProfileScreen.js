// Edit Profile — demo openEdit():
// display name, username (live lowercase-only check — the user's own
// current username counts as available even though it is in the taken
// list), bio (140 chars) and address. Saving updates Profile and the
// drawer header right away and persists via AsyncStorage.
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { checkUsernameAvailable } from '../data/users';
import { GlassButton } from '../components/Glass';
import TabBar from '../components/TabBar';

export default function EditProfileScreen({ navigation }) {
  const { user, updateProfile, showToast, t, colors: c, lastTab } = useApp();
  const insets = useSafeAreaInsets();
  const [name, setName] = useState(user?.name || '');
  const [username, setUsername] = useState(user?.username || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [address, setAddress] = useState(user?.address || 'Dhaka');

  const own = username.trim() === user?.username;
  const check = checkUsernameAvailable(username);
  const checkOk = own || check.state === 'available';

  let hint = '';
  let hintColor = c.success;
  if (!own && check.state === 'invalid') { hint = t('usernameRule'); hintColor = c.danger; }
  else if (!own && check.state === 'taken') { hint = `@${username} ${t('taken')} @${username}.reads`; hintColor = c.danger; }
  else if (username.trim()) { hint = `@${username} ${t('available')}`; hintColor = c.success; }

  const save = async () => {
    if (!name.trim()) { showToast(t('nameEmpty')); return; }
    if (!checkOk) { showToast(t('usernameRule')); return; }
    await updateProfile({
      name: name.trim(),
      username: username.trim(),
      bio: bio.trim(),
      address: address.trim() || t('dhaka'),
    });
    showToast(t('profileUpdated'));
    navigation.goBack();
  };

  const field = (label, value, setValue, props = {}) => (
    <View style={styles.field}>
      <Text style={[styles.label, { color: c.text }]}>{label}</Text>
      <View style={[styles.inwrap, { backgroundColor: c.inputBg, borderColor: c.rim }]}>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholderTextColor={c.placeholder}
          style={[styles.input, { color: c.text }]}
          {...props}
        />
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.backHead, { paddingTop: insets.top + 16 }]}>
          <TouchableOpacity onPress={() => navigation.goBack()}><Text style={[styles.back, { color: c.muted }]}>‹</Text></TouchableOpacity>
          <Text style={[styles.backTitle, { color: c.text }]}>{t('editProfile')}</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.who}>
          <View style={styles.ava}>
            <Text style={styles.avaText}>{(user?.name || 'S').charAt(0).toUpperCase()}</Text>
          </View>
          <Text style={[styles.whoName, { color: c.text }]} numberOfLines={1}>{user?.name || ''}</Text>
          <Text style={[styles.whoSub, { color: c.muted }]}>@{user?.username || ''} · {user?.address || t('dhaka')}</Text>
        </View>

        {field(t('displayName'), name, setName, { placeholder: t('namePh'), autoCapitalize: 'words' })}
        {field(t('username'), username, setUsername, { placeholder: t('usernamePh'), autoCapitalize: 'none', autoCorrect: false })}
        {hint ? <Text style={[styles.hint, { color: hintColor }]}>{hint}</Text> : null}
        {field(t('bio'), bio, setBio, { placeholder: t('bioPh'), multiline: true, maxLength: 140, style: [styles.input, styles.bioInput] })}
        {field(t('address'), address, setAddress, { placeholder: t('addressPh'), autoCapitalize: 'words' })}

        <GlassButton title={t('saveChanges')} gold onPress={save} style={{ marginTop: 20 }} />
      </ScrollView>
      </KeyboardAvoidingView>
      <TabBar navigation={navigation} active={lastTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  backHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { fontSize: 28, fontWeight: '700', paddingHorizontal: 4 },
  backTitle: { fontSize: 17, fontWeight: '800' },
  who: { alignItems: 'center', marginTop: 18, marginBottom: 18 },
  ava: { width: 84, height: 84, borderRadius: 42, backgroundColor: '#2A9A63', alignItems: 'center', justifyContent: 'center' },
  avaText: { color: '#FFFFFF', fontSize: 32, fontWeight: '800' },
  whoName: { fontSize: 17, fontWeight: '800', marginTop: 10 },
  whoSub: { fontSize: 13, marginTop: 3 },
  field: { marginBottom: 13 },
  label: { fontSize: 13, fontWeight: '600', marginBottom: 6 },
  inwrap: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 13 },
  input: { fontSize: 15, paddingVertical: 11, color: '#1A2E22' },
  bioInput: { minHeight: 74, textAlignVertical: 'top' },
  hint: { fontSize: 12, fontWeight: '600', marginTop: -5, marginBottom: 12 },
});
