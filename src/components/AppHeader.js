// Shared app header — demo `header()`:
// burger (3-line menu, opens the left drawer) + Peekaboo logo image +
// "Golpoverse" + coin pill (sage coin + balance + Buy) + sun/moon theme
// switch + avatar initial. Padding-top 20px BELOW the safe area (demo
// .hrow), so the header never sits too high. The logo is ALWAYS rendered
// — the demo once hid it at narrow widths with a CSS rule; here the
// brand text shrinks instead, so the icon never disappears.
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { GoldCoin, SunIcon, MoonIcon, MenuIcon } from './Icon';
import { Press } from './Glass';

export default function AppHeader({ navigation }) {
  const { user, colors: c, theme, toggleTheme, t, openDrawer } = useApp();
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.row, { paddingTop: insets.top + 20 }]}>
      <TouchableOpacity
        onPress={openDrawer}
        style={[styles.burger, { backgroundColor: c.headerBtnBg, borderColor: c.headerBtnBorder }]}
        accessibilityLabel={t('menu')}
      >
        <MenuIcon size={17} color={c.text} />
      </TouchableOpacity>
      <Image source={require('../../assets/golpoverse-option-2-peekaboo-2-app-icon-512.png')} style={styles.logo} />
      <Text style={[styles.brand, { color: c.text }]} numberOfLines={1}>Golpoverse</Text>
      <View style={{ flex: 1 }} />
      <Press
        onPress={() => navigation.navigate('Premium')}
        style={[styles.coinPill, { backgroundColor: c.headerBtnBg, borderColor: c.goldBorder }]}
      >
        <GoldCoin size={20} />
        <Text style={[styles.coins, { color: c.text }]}>{user?.coins ?? 250}</Text>
        <View style={[styles.buy, { backgroundColor: c.goldSoft }]}>
          <Text style={[styles.buyText, { color: c.goldText }]}>{t('buy')}</Text>
        </View>
      </Press>
      <TouchableOpacity
        onPress={toggleTheme}
        style={[styles.themeBtn, { backgroundColor: c.headerBtnBg, borderColor: c.headerBtnBorder }]}
        accessibilityLabel={t('theme')}
      >
        {theme === 'light' ? <MoonIcon size={16} color={c.headerBtnText} /> : <SunIcon size={16} color={c.headerBtnText} />}
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => navigation.navigate('Profile')}
        style={[styles.avatar, { borderColor: c.name === 'light' ? '#FFFFFF' : 'rgba(255,255,255,0.65)' }]}
        accessibilityLabel={t('profile')}
      >
        <Text style={styles.avatarText}>{(user?.name || 'G').charAt(0).toUpperCase()}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 18 },
  burger: {
    width: 32, height: 32, borderRadius: 16, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  logo: { width: 28, height: 28, borderRadius: 10 },
  brand: { fontSize: 18, fontWeight: '900', flexShrink: 1, minWidth: 0 },
  coinPill: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    borderWidth: 1, borderRadius: 999, paddingVertical: 3, paddingLeft: 5, paddingRight: 4, minHeight: 36,
  },
  coins: { fontSize: 13.5, fontWeight: '700' },
  buy: { borderRadius: 999, paddingHorizontal: 9, paddingVertical: 5 },
  buyText: { fontWeight: '700', fontSize: 11.5 },
  themeBtn: {
    width: 32, height: 32, borderRadius: 16, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  avatar: {
    width: 32, height: 32, borderRadius: 16, borderWidth: 2,
    backgroundColor: '#1F7A4E', alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
});
