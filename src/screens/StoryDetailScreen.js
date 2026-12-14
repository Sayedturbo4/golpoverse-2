// Story detail — demo viewDetail: hero cover + title / by author /
// rating · chapters + meta chips (genre, Bengali, price), synopsis,
// "Read Chapter 1 — Free" CTA, Chapters list (first 5, demo titles)
// with FREE / Unlocked / "G {coins} · 7 days" badges.
// Chapter tap follows the demo exactly: Ch 1 or unlocked -> reader;
// not enough coins -> toast + Premium; enough -> spend coins, unlock
// for 7 days, toast, reader.
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { Cover } from '../components/Cover';
import { GlassButton, Press } from '../components/Glass';
import TabBar from '../components/TabBar';
import { CHAPTER_TITLES, DEMO_SYNOPSIS } from '../data/stories';
import { isUnlocked } from '../utils/format';

export default function StoryDetailScreen({ route, navigation }) {
  const { story } = route.params;
  const { unlocks, unlockWithCoins, user, t, colors: c, showToast, settings, lastTab } = useApp();
  const insets = useSafeAreaInsets();
  const unlocked = isUnlocked(unlocks, story.id);
  const lang = settings.language;
  const chTitles = CHAPTER_TITLES[lang] || CHAPTER_TITLES.en;
  const syn = story.id === 1 ? DEMO_SYNOPSIS[lang] || DEMO_SYNOPSIS.en : story.synopsis;

  const openChapter = (n) => {
    if (n === 1 || unlocked) {
      navigation.navigate('Reader', { story, chapter: n });
      return;
    }
    if ((user?.coins ?? 0) < story.unlockCoins) {
      showToast(t('notEnough'));
      navigation.navigate('Premium');
      return;
    }
    if (unlockWithCoins(story)) {
      showToast(`${t('unlockedToast')} · −${story.unlockCoins} ${t('coinsWord')}`);
      navigation.navigate('Reader', { story, chapter: n });
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16, paddingBottom: 120 }]}
        showsVerticalScrollIndicator={false}
      >
      <View style={styles.backHead}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={[styles.back, { color: c.muted }]}>‹</Text></TouchableOpacity>
        <Text style={[styles.backTitle, { color: c.text }]}>{t('story')}</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.hero}>
        <Cover story={story} onPress={() => {}} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: c.text }]}>{story.title}</Text>
          <Text style={[styles.by, { color: c.muted }]}>{t('by')} {story.author}</Text>
          <Text style={[styles.by, { color: c.muted }]}>★ {story.rating} · {story.chapters} {t('chapters')}</Text>
          <View style={styles.meta}>
            <Text style={[styles.metaChip, { backgroundColor: c.surface, borderColor: c.rim, color: c.text }]}>{t(`g_${story.genre}`)}</Text>
            <Text style={[styles.metaChip, { backgroundColor: c.surface, borderColor: c.rim, color: c.text }]}>{t('bengaliLang')}</Text>
            <Text style={[styles.metaChip, { backgroundColor: c.surface, borderColor: c.rim, color: c.text }]}>
              {story.free ? t('ch1free') : `G ${story.unlockCoins} / 7 ${t('days')}`}
            </Text>
          </View>
        </View>
      </View>

      <Text style={[styles.syn, { color: c.name === 'light' ? '#33503F' : c.text }]}>{syn}</Text>

      <GlassButton title={t('readFree')} onPress={() => openChapter(1)} style={{ marginTop: 18 }} />

      <View style={styles.sechead}>
        <Text style={[styles.secTitle, { color: c.text }]}>{t('chapters')}</Text>
        <Text style={[styles.secCount, { color: c.muted }]}>{story.chapters} {t('total')}</Text>
      </View>

      {[1, 2, 3, 4, 5].map((n) => {
        const free = n === 1;
        const open = free || unlocked;
        return (
          <Press
            key={n}
            onPress={() => openChapter(n)}
            style={[styles.chrow, { backgroundColor: c.surface, borderColor: c.rim }]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.chTitle, { color: c.text }]}>{t('chapter')} {n}</Text>
              <Text style={[styles.chSub, { color: c.faint }]}>{chTitles[n - 1]}</Text>
            </View>
            {free ? (
              <Text style={[styles.st, { backgroundColor: 'rgba(87,201,138,0.20)', color: c.success }]}>{t('freeBadge')}</Text>
            ) : unlocked ? (
              <Text style={[styles.st, { backgroundColor: 'rgba(87,201,138,0.20)', color: c.success }]}>{t('unlocked')}</Text>
            ) : (
              <Text style={[styles.st, { backgroundColor: 'rgba(232,196,118,0.28)', color: c.goldText }]}>G {story.unlockCoins} · 7 {t('days')}</Text>
            )}
          </Press>
        );
      })}
    </ScrollView>
      <TabBar navigation={navigation} active={lastTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 18 },
  backHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { fontSize: 28, fontWeight: '700', paddingHorizontal: 4 },
  backTitle: { fontSize: 17, fontWeight: '800' },
  hero: { flexDirection: 'row', gap: 14, marginTop: 18, alignItems: 'flex-start' },
  title: { fontSize: 20, fontWeight: '800', lineHeight: 25 },
  by: { fontSize: 13.5, marginTop: 4 },
  meta: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 },
  metaChip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5, fontSize: 12, fontWeight: '600', overflow: 'hidden' },
  syn: { fontSize: 15, lineHeight: 23, marginTop: 18 },
  sechead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 22, marginBottom: 10 },
  secTitle: { fontSize: 19, fontWeight: '800' },
  secCount: { fontSize: 13, fontWeight: '600' },
  chrow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1, borderRadius: 16, padding: 14, marginBottom: 10 },
  chTitle: { fontSize: 15, fontWeight: '700' },
  chSub: { fontSize: 12.5, marginTop: 2 },
  st: { fontSize: 12, fontWeight: '700', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, overflow: 'hidden' },
});
