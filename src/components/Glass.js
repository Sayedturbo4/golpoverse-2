// Crystal-clear glass card/button — theme-aware (dark night green / light
// off-white). Transparent fill + thin rim + soft shadow only: NO blur,
// NO frost, NO white fill, NO shine.
// Press: soft 0.97 scale on touch (150ms), the "Muse-smooth" feel.
import React, { useRef } from 'react';
import { View, Text, StyleSheet, Pressable, Animated } from 'react-native';
import { useApp } from '../context/AppContext';

export function Press({ children, onPress, style, disabled }) {
  const scale = useRef(new Animated.Value(1)).current;
  const pressIn = () => Animated.timing(scale, { toValue: 0.97, duration: 150, useNativeDriver: true }).start();
  const pressOut = () => Animated.timing(scale, { toValue: 1, duration: 150, useNativeDriver: true }).start();
  if (!onPress) return <View style={style}>{children}</View>;
  return (
    <Pressable onPress={onPress} onPressIn={pressIn} onPressOut={pressOut} disabled={disabled}>
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}

export function GlassCard({ children, style, onPress }) {
  const { colors: c } = useApp();
  const Inner = (
    <View style={[styles.card, { backgroundColor: c.surface, borderColor: c.rim, shadowColor: c.shadow }, style]}>
      {children}
    </View>
  );
  if (onPress) {
    return <Press onPress={onPress}>{Inner}</Press>;
  }
  return Inner;
}

export function GlassButton({ title, onPress, style, textStyle, gold = false }) {
  const { colors: c } = useApp();
  // "Gold" CTA follows the coin style (demo .cta.gold uses the coin
  // buy gradient): tinted coin background, coin rim, deep coin text.
  return (
    <Press
      onPress={onPress}
      style={[
        styles.btn,
        { backgroundColor: gold ? c.coin.soft : c.surfaceStrong, borderColor: gold ? c.coin.rim : c.rim },
        style,
      ]}
    >
      <Text style={[styles.btnText, { color: gold ? c.goldText : c.text }, textStyle]}>{title}</Text>
    </Press>
  );
}

export function SectionTitle({ children }) {
  const { colors: c } = useApp();
  return <Text style={[styles.section, { color: c.text }]}>{children}</Text>;
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 16,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  btn: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  btnText: { fontWeight: '700', fontSize: 15 },
  section: { fontSize: 19, fontWeight: '800', marginTop: 22, marginBottom: 10 },
});
