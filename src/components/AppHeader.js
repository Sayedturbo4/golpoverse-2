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
        <MenuIcon size={16} color={c.text} />
      </TouchableOpacity>
      <Image source={require('../../assets/golpoverse-option-2-peekaboo-2-app-icon-512.png')} style={styles.logo} />
      <Text style={[styles.brand, { color: c.text }]} numberOfLines={1}>Golpoverse</Text>
      <View style={{ flex: 1 }} />
      <Press
        onPress={() => navigation.navigate('Premium')}
        style={[styles.coinPill, { backgroundColor: c.headerBtnBg, borderColor: c.goldBorder }]}
      >
        <GoldCoin size={18} />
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
  // BUG FIX (build #1): the brand truncated to "Golpove…" on a 360dp
  // phone — burger 32 + logo 28 + 18px brand + wide coin pill did not
  // fit. Everything is tightened (brand 18→16, buttons 32→30, logo
  // 28→26, gaps/padding trimmed) so the full word fits; the Peekaboo
  // logo stays. flexShrink + numberOfLines remain as a safety net for
  // very narrow screens — no header element is removed.
  row: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 14 },
  burger: {
    width: 30, height: 30, borderRadius: 15, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  logo: { width: 26, height: 26, borderRadius: 9 },
  brand: { fontSize: 16, fontWeight: '900', flexShrink: 1, minWidth: 0 },
  coinPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    borderWidth: 1, borderRadius: 999, paddingVertical: 3, paddingLeft: 5, paddingRight: 4, minHeight: 34,
  },
  coins: { fontSize: 13, fontWeight: '700' },
  buy: { borderRadius: 999, paddingHorizontal: 7, paddingVertical: 4 },
  buyText: { fontWeight: '700', fontSize: 11 },
  themeBtn: {
    width: 30, height: 30, borderRadius: 15, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  avatar: {
    width: 30, height: 30, borderRadius: 15, borderWidth: 2,
    backgroundColor: '#1F7A4E', alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
});
