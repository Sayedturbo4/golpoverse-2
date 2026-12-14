// Profile — demo viewProfile (cleaned):
// cover (tap the camera button to change it) + cover brand + big avatar
// (tap its camera button to change the photo) + name with the equipped
// badge beside it + @username · address + bio + the equipped badge chip
// + Edit profile / Badges buttons + stats + ONLY two menu rows:
// My Library and Downloads. Everything else (Settings, Wallet & gifts,
// Coin history, Notifications, Developer, Log out) lives in the
// hamburger drawer on the Home header.
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../context/AppContext';
import { coverSourceFor } from '../data/covers';
import { badgeNameKey } from '../data/badges';
import {
  GoldCoin, BookIcon, DownloadIcon, CameraIcon,
  BadgeIcon,
} from '../components/Icon';
import { GlassButton, Press } from '../components/Glass';
import CoverPicker from '../components/CoverPicker';
import TabBar from '../components/TabBar';

const LOGO = require('../../assets/golpoverse-option-2-peekaboo-2-app-icon-512.png');

export default function ProfileScreen({ navigation }) {
  const { user, unlocks, chaptersRead, colors: c, t, showToast, updateProfile, equippedBadge, lastTab } = useApp();
  const insets = useSafeAreaInsets();
  const [coverPickerOpen, setCoverPickerOpen] = useState(false);
  const unlockedCount = 3 + Object.keys(unlocks).length;

  const pickPhoto = async () => {
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert(t('profile'), t('coverSub'));
        return;
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });
      if (!res.canceled && res.assets?.[0]?.uri) {
        updateProfile({ photo: res.assets[0].uri });
        showToast(t('profileUpdated'));
      }
    } catch (e) {
      showToast(t('soon'));
    }
  };

  const stats = [
    { icon: <GoldCoin size={24} />, value: user?.coins ?? 250, label: t('coinsWord'), onPress: () => navigation.navigate('Wallet') },
    { icon: null, value: unlockedCount, label: t('unlocked'), onPress: () => navigation.navigate('Main', { screen: 'Library' }) },
    { icon: null, value: chaptersRead, label: t('chaptersRead'), onPress: () => showToast(t('soon')) },
  ];

  const menuRow = (icon, label, sub, onPress) => (
    <Press onPress={onPress} style={[styles.row, { backgroundColor: c.surface, borderColor: c.rim }]}>
      <View style={[styles.mi, { backgroundColor: '#2A9A63' }]}>{icon}</View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.rowTitle, { color: c.text }]}>{label}</Text>
        <Text style={[styles.rowSub, { color: c.faint }]}>{sub}</Text>
      </View>
      <Text style={{ color: c.muted, fontSize: 18 }}>›</Text>
    </Press>
  );

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 130 }} showsVerticalScrollIndicator={false}>
        {/* Cover — fitted inside the layout, all 4 corners visible. */}
        <View style={[styles.coverWrap, { marginTop: insets.top + 18 }]}>
          <Image source={coverSourceFor(user)} style={styles.cover} />
          <View style={styles.coverShade} />
          <View style={styles.coverBrand}>
            <Image source={LOGO} style={{ width: 22, height: 22, borderRadius: 6 }} />
            <Text style={styles.coverBrandText}>Golpoverse</Text>
          </View>
          <TouchableOpacity
            onPress={() => setCoverPickerOpen(true)}
            style={[styles.coverCam, { backgroundColor: c.coin.soft, borderColor: c.coin.rim }]}
            accessibilityLabel={t('changeCover')}
          >
            <CameraIcon size={15} color={c.goldText} />
          </TouchableOpacity>
        </View>

        {/* Avatar — overlaps the cover bottom. */}
        <View style={styles.avaWrap}>
          <View style={styles.ava}>
            {user?.photo ? (
              <Image source={{ uri: user.photo }} style={{ width: 92, height: 92, borderRadius: 46 }} />
            ) : (
              <Text style={styles.avaText}>{(user?.name || 'S').charAt(0).toUpperCase()}</Text>
            )}
          </View>
          <TouchableOpacity
            onPress={pickPhoto}
            style={[styles.avaCam, { backgroundColor: c.coin.soft, borderColor: c.coin.rim }]}
            accessibilityLabel={t('changePhoto')}
          >
            <CameraIcon size={14} color={c.goldText} />
          </TouchableOpacity>
        </View>

        <View style={styles.head}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: c.text }]}>{user?.name || 'Sayed Hasan'}</Text>
            {equippedBadge ? <BadgeIcon id={equippedBadge} size={20} /> : null}
          </View>
          <Text style={[styles.handle, { color: c.muted }]}>@{user?.username || 'sayedhasan'} · {user?.address || t('dhaka')}</Text>
          {user?.bio ? <Text style={[styles.bio, { color: c.muted }]}>{user.bio}</Text> : null}
          {equippedBadge ? (
            <View style={[styles.badgeChip, { backgroundColor: c.coin.soft, borderColor: c.coin.rim }]}>
              <BadgeIcon id={equippedBadge} size={16} />
              <Text style={[styles.badgeChipText, { color: c.goldText }]}>{t(badgeNameKey(equippedBadge))}</Text>
            </View>
          ) : null}
        </View>

        <View style={styles.actions}>
          <GlassButton
            title={t('editProfile')}
            onPress={() => navigation.navigate('EditProfile')}
            outerStyle={{ flex: 1 }}
          />
          <GlassButton
            title={t('badges')}
            onPress={() => navigation.navigate('Badges')}
            outerStyle={{ flex: 1 }}
          />
        </View>

        <View style={styles.stats}>
          {stats.map((s, i) => (
            <Press key={i} onPress={s.onPress} outerStyle={{ flex: 1 }} style={[styles.stat, { backgroundColor: c.surface, borderColor: c.rim }]}>
              {s.icon || <View style={{ height: 24 }} />}
              <Text style={[styles.statValue, { color: c.text }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { color: c.muted }]}>{s.label}</Text>
            </Press>
          ))}
        </View>

        <View style={{ paddingHorizontal: 18, marginTop: 16, gap: 10 }}>
          {menuRow(<BookIcon size={19} color="#FFFFFF" />, t('myLibrary'), t('myLibrarySub'), () => navigation.navigate('Main', { screen: 'Library' }))}
          {menuRow(<DownloadIcon size={19} color="#FFFFFF" />, t('downloads'), t('downloadsSub'), () => showToast(t('soon')))}
        </View>
      </ScrollView>

      <CoverPicker visible={coverPickerOpen} onClose={() => setCoverPickerOpen(false)} />
      <TabBar navigation={navigation} active={lastTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  coverWrap: { marginHorizontal: 18, aspectRatio: 16 / 8.6, borderRadius: 26, overflow: 'hidden' },
  cover: { width: '100%', height: '100%' },
  coverShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.18)' },
  coverBrand: {
    position: 'absolute', left: 12, top: 10, flexDirection: 'row',
    alignItems: 'center', gap: 5,
  },
  coverBrandText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
  coverCam: {
    position: 'absolute', right: 12, top: 10,
    width: 34, height: 34, borderRadius: 17, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  avaWrap: { alignItems: 'center', marginTop: -44, zIndex: 1 },
  ava: {
    width: 92, height: 92, borderRadius: 46, backgroundColor: '#2A9A63',
    borderWidth: 3.5, borderColor: '#FFFFFF',
    alignItems: 'center', justifyContent: 'center',
  },
  avaText: { color: '#FFFFFF', fontSize: 38, fontWeight: '700' },
  avaCam: {
    position: 'absolute', right: '50%', marginRight: -50, bottom: 0,
    width: 30, height: 30, borderRadius: 15, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  head: { alignItems: 'center', marginTop: 12, paddingHorizontal: 24 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  name: { fontSize: 20, fontWeight: '800' },
  handle: { fontSize: 13, marginTop: 3 },
  bio: { fontSize: 13.5, lineHeight: 20, marginTop: 8, textAlign: 'center' },
  badgeChip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    borderWidth: 1, borderRadius: 999, paddingHorizontal: 11, paddingVertical: 5, marginTop: 10,
  },
  badgeChipText: { fontSize: 12.5, fontWeight: '700' },
  actions: { flexDirection: 'row', gap: 10, paddingHorizontal: 18, marginTop: 16 },
  stats: { flexDirection: 'row', gap: 10, paddingHorizontal: 18, marginTop: 14 },
  stat: { borderWidth: 1, borderRadius: 18, padding: 13, alignItems: 'center' },
  statValue: { fontSize: 17, fontWeight: '800', marginTop: 6 },
  statLabel: { fontSize: 11.5, marginTop: 2 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 12,
  },
  mi: { width: 37, height: 37, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontSize: 14.5, fontWeight: '600' },
  rowSub: { fontSize: 11.5, marginTop: 1 },
});
