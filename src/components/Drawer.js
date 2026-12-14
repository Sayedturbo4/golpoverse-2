// Left side drawer — demo .drawerwrap/.drawer:
// burger on the Home header opens it. Header shows the avatar initial,
// name + equipped badge, @username · address. Rows: Settings, Wallet &
// gifts, Coin history, Notifications, Developer, Log out, then the
// version line. Slides in from the left (built-in Animated only —
// no Reanimated/worklets) over a dark scrim; tapping the scrim closes
// it. Rendered globally in App.js so it works from every screen.
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { navigate } from '../utils/navRef';
import {
  SettingsIcon, WalletIcon, HistoryIcon, BellIcon, CodeIcon,
  LogoutIcon, BadgeIcon,
} from './Icon';
import { Press } from './Glass';

const DRAWER_W = 272;

export default function Drawer() {
  const { user, drawerOpen, closeDrawer, logout, showToast, t, colors: c, equippedBadge } = useApp();
  const insets = useSafeAreaInsets();
  const [visible, setVisible] = useState(false);
  const slide = useRef(new Animated.Value(-DRAWER_W - 24)).current;
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (drawerOpen) {
      setVisible(true);
      Animated.parallel([
        Animated.timing(slide, { toValue: 0, duration: 300, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: 250, useNativeDriver: true }),
      ]).start();
    } else if (visible) {
      Animated.parallel([
        Animated.timing(slide, { toValue: -DRAWER_W - 24, duration: 260, useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0, duration: 220, useNativeDriver: true }),
      ]).start(() => setVisible(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawerOpen]);

  if (!visible) return null;

  const go = (fn) => () => {
    closeDrawer();
    fn();
  };

  const row = (iconNode, bg, label, sub, onPress, danger) => (
    <Press onPress={onPress} style={styles.drow}>
      <View style={[styles.mi, { backgroundColor: bg }]}>{iconNode}</View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.drowTitle, { color: danger ? c.danger : c.text }]}>{label}</Text>
        {sub ? <Text style={[styles.drowSub, { color: c.faint }]}>{sub}</Text> : null}
      </View>
    </Press>
  );

  const doLogout = go(async () => {
    await logout();
    showToast(t('loggedOut'));
  });

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Animated.View style={[styles.scrim, { opacity: fade }]}>
        <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={closeDrawer} />
      </Animated.View>
      <Animated.View
        style={[
          styles.drawer,
          {
            backgroundColor: c.name === 'light' ? '#F4F7F0' : '#16382A',
            borderRightColor: c.rim,
            paddingTop: insets.top + 22,
            transform: [{ translateX: slide }],
          },
        ]}
      >
        <View style={styles.dhead}>
          <View style={styles.dava}>
            <Text style={styles.davaText}>{(user?.name || 'S').charAt(0).toUpperCase()}</Text>
          </View>
          <View style={{ flex: 1, minWidth: 0 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Text style={[styles.dname, { color: c.text }]} numberOfLines={1}>{user?.name || 'Sayed Hasan'}</Text>
              {equippedBadge ? <BadgeIcon id={equippedBadge} size={17} /> : null}
            </View>
            <Text style={[styles.dsub, { color: c.muted }]} numberOfLines={1}>
              @{user?.username || 'sayedhasan'} · {user?.address || t('dhaka')}
            </Text>
          </View>
        </View>

        {row(<SettingsIcon size={19} color="#FFFFFF" />, '#54655A', t('settings'), t('settingsSub'), go(() => navigate('Settings')))}
        {row(<WalletIcon size={19} color="#FFFFFF" />, '#5D946E', t('wallet'), t('walletSub'), go(() => navigate('Wallet')))}
        {row(<HistoryIcon size={19} color="#FFFFFF" />, '#7D8F6A', t('coinHistory'), t('coinHistorySub'), go(() => navigate('CoinHistory')))}
        {row(<BellIcon size={19} color="#FFFFFF" />, '#AD4A70', t('notifications'), t('notificationsSub'), go(() => showToast(t('soon'))))}
        {row(<CodeIcon size={19} color="#FFFFFF" />, '#357A68', t('developer'), t('developerSub'), go(() => showToast(t('soon'))))}
        {row(<LogoutIcon size={19} color="#FFFFFF" />, '#8A5A4A', t('logout'), '', doLogout, true)}

        <Text style={[styles.dver, { color: c.faint }]}>{t('version')}</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  drawer: {
    position: 'absolute', left: 0, top: 0, bottom: 0, width: DRAWER_W,
    borderRightWidth: 1, borderTopRightRadius: 28, borderBottomRightRadius: 28,
    paddingHorizontal: 16, paddingBottom: 22,
    shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 44, shadowOffset: { width: 18, height: 0 },
    elevation: 16,
  },
  dhead: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 18, marginBottom: 6 },
  dava: {
    width: 52, height: 52, borderRadius: 26, backgroundColor: '#2A9A63',
    alignItems: 'center', justifyContent: 'center',
  },
  davaText: { color: '#FFFFFF', fontSize: 22, fontWeight: '800' },
  dname: { fontSize: 16, fontWeight: '800' },
  dsub: { fontSize: 12, marginTop: 2 },
  drow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 11 },
  mi: { width: 37, height: 37, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  drowTitle: { fontSize: 14.5, fontWeight: '600' },
  drowSub: { fontSize: 11.5, fontWeight: '500', marginTop: 1 },
  dver: { fontSize: 12.5, fontWeight: '500', textAlign: 'center', marginTop: 18 },
});
