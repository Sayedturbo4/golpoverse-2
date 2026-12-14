// Reader — demo viewReader: "Chapter N" header, old-book paper page
// (#f7f0de) by default, toggle switches to dark green (#12211a),
// two tools only: mode toggle + "Next chapter ›".
// Next follows the demo: unlocked -> next chapter; locked -> toast
// "Coins are needed to unlock the next chapter" and back to detail.
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { READER_THEMES } from '../utils/theme';
import { chapterText } from '../data/stories';
import { isUnlocked } from '../utils/format';
import { Press } from '../components/Glass';

export default function ReaderScreen({ route, navigation }) {
  const { story, chapter = 1 } = route.params;
  const { unlocks, t, colors: c, showToast, setChaptersRead } = useApp();
  const insets = useSafeAreaInsets();
  const [ch, setCh] = useState(chapter);
  const [readerDark, setReaderDark] = useState(false);
  const theme = READER_THEMES[readerDark ? 'Dark' : 'Old Book'];
  const unlocked = isUnlocked(unlocks, story.id);
  const paras = chapterText(story, ch).split('\n\n');

  const openChapter = (n) => {
    setCh(n);
    setChaptersRead((prev) => prev + 1);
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
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 24 }]} showsVerticalScrollIndicator={false}>
        <View style={[styles.page, { backgroundColor: theme.bg }]}>
          <Text style={[styles.pageTitle, { color: theme.text }]}>{story.title}</Text>
          {paras.map((p, i) => (
            <Text key={i} style={[styles.body, { color: theme.text }]}>{p}</Text>
          ))}
        </View>
        <View style={styles.tools}>
          <Press
            onPress={() => setReaderDark(!readerDark)}
            style={[styles.toolBtn, { backgroundColor: c.surface, borderColor: c.rim }]}
          >
            <Text style={[styles.toolText, { color: c.text }]}>{readerDark ? t('oldBook') : t('darkMode')}</Text>
          </Press>
          <Press
            onPress={next}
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
  content: { paddingHorizontal: 18 },
  page: { borderRadius: 23, paddingVertical: 24, paddingHorizontal: 20, marginTop: 14 },
  pageTitle: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  body: { fontSize: 16.5, lineHeight: 32, marginTop: 14 },
  tools: { flexDirection: 'row', gap: 10, marginTop: 14 },
  toolBtn: { flex: 1, borderWidth: 1, borderRadius: 999, paddingVertical: 12, alignItems: 'center' },
  toolBtnGold: {},
  toolText: { fontWeight: '700', fontSize: 14 },
});
