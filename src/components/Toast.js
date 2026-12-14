// Dark-glass toast (demo .toast): dark green pill, pale text, thin green
// rim — the SAME toast in both themes, floating above the tab bar.
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toastMsg } = useApp();
  const insets = useSafeAreaInsets();
  if (!toastMsg) return null;
  return (
    <View style={[styles.wrap, { bottom: Math.max(96, insets.bottom + 88) }]} pointerEvents="none">
      <View style={styles.pill}>
        <Text style={styles.text}>{toastMsg}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, alignItems: 'center', zIndex: 90 },
  pill: {
    backgroundColor: 'rgba(13,43,26,0.94)',
    borderWidth: 1,
    borderColor: 'rgba(159,227,187,0.30)',
    borderRadius: 999,
    paddingVertical: 11,
    paddingHorizontal: 18,
    maxWidth: '86%',
    shadowColor: '#000',
    shadowOpacity: 0.34,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
  text: { color: '#EEF6F0', fontWeight: '600', fontSize: 13, lineHeight: 18, textAlign: 'center' },
});
