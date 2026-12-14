// Story cover — demo `cover()`: 160° gradient (c1 -> c2), motif SVG
// (moon / sun / rain / lamp), FREE badge or coin-lock badge, and on large
// covers the genre, title and author. Small covers (trending / continue)
// show the motif only. Pure SVG vectors — no emoji anywhere.
import React, { memo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Circle, Path, Rect, Ellipse, LinearGradient, Defs, Stop, G } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import { LockIcon } from './Icon';

export function Motif({ kind, width = 100, height = 137 }) {
  const vb = '0 0 100 137';
  if (kind === 'moon') {
    return (
      <Svg width={width} height={height} viewBox={vb} preserveAspectRatio="xMidYMid slice">
        <Circle cx="70" cy="36" r="16" fill="#F4E6B8" />
        <Circle cx="61" cy="30" r="13" fill="rgba(0,0,0,0.24)" />
        <G fill="#FFFFFF" opacity="0.75">
          <Circle cx="22" cy="28" r="1.5" />
          <Circle cx="40" cy="50" r="1.1" />
          <Circle cx="84" cy="68" r="1.2" />
        </G>
        <Path d="M0 118 Q30 100 55 112 T100 108 V137 H0Z" fill="rgba(0,0,0,0.3)" />
      </Svg>
    );
  }
  if (kind === 'sun') {
    return (
      <Svg width={width} height={height} viewBox={vb} preserveAspectRatio="xMidYMid slice">
        <Circle cx="50" cy="50" r="27" fill="rgba(255,217,138,0.22)" />
        <Circle cx="50" cy="50" r="19" fill="#FFD98A" />
        <Path d="M0 104 Q28 86 52 98 T100 94 V137 H0Z" fill="rgba(0,0,0,0.28)" />
        <Path d="M0 120 Q34 106 62 116 T100 114 V137 H0Z" fill="rgba(0,0,0,0.38)" />
      </Svg>
    );
  }
  if (kind === 'rain') {
    return (
      <Svg width={width} height={height} viewBox={vb} preserveAspectRatio="xMidYMid slice">
        <G stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round">
          <Path d="M18 14l-6 16M42 8l-6 16M66 16l-6 16M88 8l-6 16M30 44l-6 16M56 40l-6 16M80 46l-6 16" />
        </G>
        <Ellipse cx="50" cy="118" rx="32" ry="6" fill="rgba(255,255,255,0.22)" />
      </Svg>
    );
  }
  // lamp
  return (
    <Svg width={width} height={height} viewBox={vb} preserveAspectRatio="xMidYMid slice">
      <Circle cx="50" cy="44" r="25" fill="rgba(255,217,138,0.24)" />
      <Rect x="44" y="26" width="12" height="18" rx="3" fill="#FFD98A" />
      <Rect x="48.5" y="44" width="3" height="62" fill="rgba(0,0,0,0.5)" />
      <Path d="M0 122h100v15H0z" fill="rgba(0,0,0,0.36)" />
    </Svg>
  );
}

function CoverInner({ story, small, width, height, showText }) {
  const { colors: c, t } = useApp();
  const gid = `cov-${String(story.id)}`;
  return (
    <View style={[styles.cover, { width, height, borderColor: c.rim }]}>
      <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id={gid} x1="0" y1="0" x2="0.9" y2="1">
            <Stop offset="0" stopColor={story.c1} />
            <Stop offset="1" stopColor={story.c2} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width={width} height={height} fill={`url(#${gid})`} />
      </Svg>
      <View style={styles.motif}>
        <Motif kind={story.motif} width={width} height={height} />
      </View>
      {small ? null : (
        <View style={styles.badgeRow}>
          {story.free ? (
            <Text style={[styles.badgeFree, { backgroundColor: c.badgeFreeBg, color: c.badgeFreeText }]}>{t('freeBadge')}</Text>
          ) : (
            <View style={[styles.badgeLock, { backgroundColor: c.badgeLockBg }]}>
              <LockIcon size={10} color={c.badgeLockText} />
              <Text style={[styles.badgeLockText, { color: c.badgeLockText }]}>{story.unlockCoins}</Text>
            </View>
          )}
        </View>
      )}
      {showText ? (
        <View style={styles.textBox}>
          <Text style={styles.genre}>{t(`g_${story.genre}`)}</Text>
          <Text style={styles.title} numberOfLines={2}>{story.title}</Text>
          <Text style={styles.author} numberOfLines={1}>{story.author}</Text>
        </View>
      ) : null}
    </View>
  );
}

// Grid cover: 3-column, ~137px tall like the demo (aspect ~100/137).
export const Cover = memo(function Cover({ story, onPress, style }) {
  return (
    <TouchableOpacity style={style} activeOpacity={0.85} onPress={onPress}>
      <CoverInner story={story} width={104} height={141} showText />
    </TouchableOpacity>
  );
});

// Small cover used in Trending rows / Continue reading (motif only).
export const SmallCover = memo(function SmallCover({ story, size = 52 }) {
  return <CoverInner story={story} small width={size} height={Math.round(size * 1.15)} />;
});

const styles = StyleSheet.create({
  cover: { borderRadius: 14, borderWidth: 1, overflow: 'hidden', position: 'relative' },
  motif: { ...StyleSheet.absoluteFillObject },
  badgeRow: { position: 'absolute', top: 9, left: 9, zIndex: 3 },
  badgeFree: { fontSize: 9, fontWeight: '700', letterSpacing: 0.5, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, overflow: 'hidden' },
  badgeLock: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  badgeLockText: { fontSize: 10, fontWeight: '700' },
  textBox: { position: 'absolute', left: 9, right: 9, bottom: 9, zIndex: 3 },
  genre: { color: 'rgba(255,255,255,0.85)', fontSize: 9, fontWeight: '700' },
  title: { color: '#FFFFFF', fontSize: 12.5, fontWeight: '800', lineHeight: 16, marginTop: 2 },
  author: { color: 'rgba(255,255,255,0.8)', fontSize: 10, marginTop: 2 },
});
