// Reader — demo viewReader: "Chapter N" header, 3-state reading page
// (Light / Dark / Old Book — demo finals 2026-12-14 23:31), mode
// buttons under the page + a sun/moon/book icon top-right that cycles
// the mode. The page defaults to the APP theme (Light app -> Light
// page, Dark app -> Dark page); cream paper ONLY in Old Book mode.
// Next follows the demo: unlocked -> next chapter; locked -> toast
// "Coins are needed to unlock the next chapter" and back to detail.
// Prev goes back one chapter (disabled on Chapter 1).
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { READER_THEMES } from '../utils/theme';
import { chapterText } from '../data/stories';
import { isUnlocked } from '../utils/format';
import { Press } from '../components/Glass';
import { SunIcon, MoonIcon, BookIcon } from '../components/Icon';

const MODES = ['light', 'dark', 'oldbook'];
const MODE_LABELS = { light: 'lightMode', dark: 'darkMode', oldbook: 'oldBook' };
const MODE_ICONS = { light: SunIcon, dark: MoonIcon, oldbook: BookIcon };

export default function ReaderScreen({ route, navigation }) {
  const { story, chapter = 1 } = route.params;
  const { unlocks, t, colors: c, theme: appTheme, showToast, setChaptersRead } = useApp();
  const insets = useSafeAreaInsets();
  const [ch, setCh] = useState(chapter);
  // Default follows the APP theme — Light app shows the soft greenish
  // Light page, never the cream Old-Book paper, by default.
  const [mode, setMode] = useState(appTheme === 'light' ? 'light' : 'dark');
  const theme = READER_THEMES[mode];
  const unlocked = isUnlocked(unlocks, story.id);
  const paras = chapterText(story, ch).split('\n\n');

  const cycleMode = () => {
    const i = MODES.indexOf(mode);
    setMode(MODES[(i + 1) % MODES.length]);
  };
  const ModeIcon = MODE_ICONS[mode];

  const openChapter = (n) => {
    setCh(n);
    setChaptersRead((prev) => prev + 1);
  };

  const prev = () => {
    if (ch <= 1) return;
    openChapter(ch - 1);
  };

  const next = () => {
    if (unlocked) {
      if (ch >= story.chapters) { navigation.goBack(); return; }
      openChapter(ch + 1);
      return;
    }
    showToast(t('nextLocked'));
    navigation.goBack();
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <View style={[styles.top, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={[styles.back, { color: c.muted }]}>‹</Text></TouchableOpacity>
        <Text style={[styles.topTitle, { color: c.text }]}>{t('chapter')} {ch}</Text>
        <TouchableOpacity
          onPress={cycleMode}
          style={[styles.modeTop, { backgroundColor: c.surface, borderColor: c.rim }]}
          accessibilityLabel={t(MODE_LABELS[mode])}
        >
          <ModeIcon size={16} color={c.text} />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 24 }]} showsVerticalScrollIndicator={false}>
        <View style={[styles.page, { backgroundColor: theme.bg }]}>
          <Text style={[styles.pageTitle, { color: theme.text }]}>{story.title}</Text>
          {paras.map((p, i) => (
            <Text key={i} style={[styles.body, { color: theme.text }]}>{p}</Text>
          ))}
        </View>
        {/* Reading modes — Light / Dark / Old Book */}
        <View style={styles.tools}>
          {MODES.map((m) => (
            <Press
              key={m}
              onPress={() => setMode(m)}
              // BUG FIX (build #1): flex MUST be on the Pressable (see
              // Glass.js) — the old flex:1 on the inner view collapsed
              // the buttons and the first pill bled to the screen edge.
              outerStyle={{ flex: 1 }}
              style={[styles.toolBtn, {
                backgroundColor: mode === m ? c.packSelBg : c.surface,
                borderColor: mode === m ? c.packSelBorder : c.rim,
              }]}
            >
              <Text style={[styles.toolText, { color: c.text }]}>{t(MODE_LABELS[m])}</Text>
            </Press>
          ))}
        </View>
        {/* Chapter navigation — Prev (disabled on Chapter 1) + Next */}
        <View style={styles.tools}>
          <Press
            onPress={prev}
            disabled={ch <= 1}
            outerStyle={{ flex: 1, opacity: ch <= 1 ? 0.4 : 1 }}
            style={[styles.toolBtn, { backgroundColor: c.surface, borderColor: c.rim }]}
          >
            <Text style={[styles.toolText, { color: c.text }]}>{t('prevChapter')}</Text>
          </Press>
          <Press
            onPress={next}
            outerStyle={{ flex: 1 }}
            style={[styles.toolBtn, styles.toolBtnGold, { backgroundColor: c.surface, borderColor: c.rim }]}
          >
            <Text style={[styles.toolText, { color: c.text }]}>{t('nextChapter')}</Text>
          </Press>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 18 },
  back: { fontSize: 28, fontWeight: '700', paddingHorizontal: 4 },
  topTitle: { fontSize: 17, fontWeight: '800' },
  modeTop: {
    width: 32, height: 32, borderRadius: 16, borderWidth: 1,
    alignItems: 'center', justifyContent: 'center',
  },
  content: { paddingHorizontal: 18 },
  page: { borderRadius: 23, paddingVertical: 24, paddingHorizontal: 20, marginTop: 14 },
  pageTitle: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  body: { fontSize: 16.5, lineHeight: 32, marginTop: 14 },
  tools: { flexDirection: 'row', gap: 10, marginTop: 14 },
  // NOTE: no flex here — flex lives on the Pressable via outerStyle.
  toolBtn: { borderWidth: 1, borderRadius: 999, paddingVertical: 12, alignItems: 'center' },
  toolBtnGold: {},
  toolText: { fontWeight: '700', fontSize: 14 },
});
