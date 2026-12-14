// Bottom tab bar — demo #tabbar: floating glass pill (left/right 16,
// bottom 16), three tabs Home / Library / Premium with SVG icon + label,
// active tab gets the pill. The demo shows the bar on Home, Library,
// Premium AND on Profile / Settings / Detail (active = last tab), so
// stack screens render the same bar as a footer.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { HomeIcon, BookIcon, CrownIcon } from './Icon';
import { Press } from './Glass';

const TABS = [
  { name: 'Home', Icon: HomeIcon, labelKey: 'home' },
  { name: 'Library', Icon: BookIcon, labelKey: 'library' },
  { name: 'Premium', Icon: CrownIcon, labelKey: 'premium' },
];

export default function TabBar({ navigation, active, floating = true }) {
  const { colors: c, t, setLastTab } = useApp();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: c.tabBar,
          borderColor: c.rim,
          bottom: floating ? Math.max(16, insets.bottom + 8) : 16,
        },
      ]}
    >
      {TABS.map((tab) => {
        const focused = active === tab.name;
        return (
          <Press
            key={tab.name}
            onPress={() => {
              setLastTab(tab.name);
              navigation.navigate('Main', { screen: tab.name });
            }}
            // BUG FIX (build #1): flex MUST be on the Pressable (see
            // Glass.js) — without it the three tabs shrank to content
            // width and clustered as "HomeLibraryPremium" in the middle.
            outerStyle={{ flex: 1 }}
            style={[styles.tab, focused && { backgroundColor: c.pillActive }]}
          >
            <tab.Icon size={22} color={focused ? c.text : c.tabInactive} />
            <Text style={[styles.label, { color: focused ? c.text : c.tabInactive }]}>{t(tab.labelKey)}</Text>
          </Press>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 16,
    right: 16,
    height: 68,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 14 },
    elevation: 8,
    zIndex: 50,
  },
  // NOTE: no flex here — flex lives on the Pressable via outerStyle.
  tab: { alignItems: 'center', justifyContent: 'center', paddingVertical: 6, borderRadius: 999 },
  label: { fontSize: 11, fontWeight: '700', marginTop: 1 },
});
