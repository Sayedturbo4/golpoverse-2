// Home — demo viewHome, in order:
// header, search (live-filters the grid), swipeable banner carousel
// (auto-advance 4.2s, dots, swipe pauses it 6s), Continue reading
// (story 1, Chapter 7/24, 62%), Browse-by-mood chips, Trending ranked
// 1–5, New this month (3-col cover grid). FlatList throughout — no
// ScrollView for the long lists. Press scale 0.97 via Press.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity, useWindowDimensions, Image } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { DEMO_STORIES, BANNERS } from '../data/stories';
import { Cover, SmallCover } from '../components/Cover';
import AppHeader from '../components/AppHeader';
import { SearchIcon } from '../components/Icon';
import { Press } from '../components/Glass';

const MOODS = ['all', 'mystery', 'romance', 'thriller', 'fantasy', 'horror', 'drama'];

export default function HomeScreen({ navigation }) {
  const { colors: c, t, setLastTab } = useApp();
  const { width: winW } = useWindowDimensions();
  const [query, setQuery] = useState('');
  const [mood, setMood] = useState('all');
  const [bannerIdx, setBannerIdx] = useState(0);
  const bannerRef = useRef(null);
  const holdUntil = useRef(0);
  const bannerW = winW - 36;

  useFocusEffect(useCallback(() => { setLastTab('Home'); }, [setLastTab]));

  const trending = useMemo(
    () => [...DEMO_STORIES].sort((a, b) => b.rating - a.rating).slice(0, 5),
    [],
  );

  const gridStories = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) {
      return DEMO_STORIES.filter((s) => (s.title + ' ' + s.author + ' ' + t(`g_${s.genre}`)).toLowerCase().includes(q));
    }
    if (mood === 'all') return DEMO_STORIES.slice(0, 6);
    const list = DEMO_STORIES.filter((s) => s.genre === mood);
    return list.length ? list : DEMO_STORIES.slice(0, 3);
  }, [query, mood, t]);

  // Banner auto-advance every 4.2s; a manual swipe holds it for 6s.
  useEffect(() => {
    const timer = setInterval(() => {
      if (Date.now() < holdUntil.current) return;
      setBannerIdx((i) => {
        const next = (i + 1) % BANNERS.length;
        bannerRef.current?.scrollToOffset({ offset: next * bannerW, animated: true });
        return next;
      });
    }, 4200);
    return () => clearInterval(timer);
  }, [bannerW]);

  const onBannerScroll = (e) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / bannerW);
    if (i !== bannerIdx && i >= 0 && i < BANNERS.length) setBannerIdx(i);
  };

  const goStory = (story) => navigation.navigate('StoryDetail', { story });
  const continueStory = DEMO_STORIES[0];

  const header = (
    <View>
      <AppHeader navigation={navigation} />
      <View style={[styles.search, { backgroundColor: c.inputBg, borderColor: c.rim }]}>
        <SearchIcon size={17} color={c.faint} />
        <TextInput
          style={[styles.searchInput, { color: c.text }]}
          placeholder={t('searchPh')}
          placeholderTextColor={c.placeholder}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
        />
      </View>

      {/* Banner carousel */}
      <View style={styles.bannerWrap}>
        <FlatList
          ref={bannerRef}
          data={BANNERS}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          snapToInterval={bannerW}
          decelerationRate="fast"
          onMomentumScrollEnd={onBannerScroll}
          onTouchStart={() => { holdUntil.current = Date.now() + 6000; }}
          keyExtractor={(_, i) => `banner-${i}`}
          renderItem={({ item }) => {
            const s = DEMO_STORIES.find((x) => x.id === item.storyId);
            return (
              <TouchableOpacity activeOpacity={0.9} onPress={() => goStory(s)} style={{ width: bannerW }}>
                <View style={[styles.banner, { width: bannerW }]}>
                  <Image source={item.image} style={styles.bannerImg} />
                  <View style={styles.bannerShade} />
                  <View style={styles.bannerText}>
                    <Text style={styles.bannerTag}>{t(item.tagKey)}</Text>
                    <Text style={styles.bannerTitle} numberOfLines={1}>{s.title}</Text>
                    <Text style={styles.bannerSub}>
                      {(item.storyId === 1 ? t('ch1free') : `${s.chapters} ${t('chapters')}`)} · {t(`g_${s.genre}`)}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          }}
        />
        <View style={styles.dots}>
          {BANNERS.map((_, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => { holdUntil.current = Date.now() + 6000; bannerRef.current?.scrollToOffset({ offset: i * bannerW, animated: true }); setBannerIdx(i); }}
              style={[styles.dot, { backgroundColor: i === bannerIdx ? c.dotOn : c.dotOff }]}
            />
          ))}
        </View>
      </View>

      {/* Continue reading */}
      <View style={[styles.sechead, { marginTop: 20 }]}>
        <Text style={[styles.secTitle, { color: c.text }]}>{t('continueReading')}</Text>
      </View>
      <Press onPress={() => goStory(continueStory)} style={[styles.cont, { backgroundColor: c.contBg, borderColor: c.contBorder }]}>
        <SmallCover story={continueStory} size={56} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.contTitle, { color: c.contText }]} numberOfLines={1}>{continueStory.title}</Text>
          <Text style={[styles.contMeta, { color: c.contMuted }]}>{t('chapter')} 7 / 24 · 62% {t('readWord')}</Text>
          <View style={[styles.bar, { backgroundColor: c.rimSoft }]}>
            <View style={[styles.barFill, { width: '62%' }]} />
          </View>
        </View>
        <Text style={[styles.contPlay, { color: c.contPlay }]}>▶</Text>
      </Press>

      {/* Browse by mood */}
      <View style={styles.sechead}>
        <Text style={[styles.secTitle, { color: c.text }]}>{t('browseMood')}</Text>
      </View>
      <View style={styles.chips}>
        {MOODS.map((m) => (
          <Press
            key={m}
            onPress={() => setMood(m)}
            style={[styles.chip, { backgroundColor: m === mood ? c.chipOnBg : c.surface, borderColor: m === mood ? c.chipOnBg : c.rim }]}
          >
            <Text style={[styles.chipText, { color: m === mood ? c.chipOnText : c.text }]}>{t(`g_${m}`)}</Text>
          </Press>
        ))}
      </View>

      {/* Trending */}
      <View style={styles.sechead}>
        <Text style={[styles.secTitle, { color: c.text }]}>{t('trending')}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Library')}>
          <Text style={[styles.seeAll, { color: c.gold }]}>{t('seeAll')}</Text>
        </TouchableOpacity>
      </View>
      {trending.map((s, i) => (
        <Press key={s.id} onPress={() => goStory(s)} style={[styles.trend, { backgroundColor: c.surface, borderColor: c.rimSoft }]}>
          <Text style={[styles.rank, { color: c.gold }]}>{i + 1}</Text>
          <SmallCover story={s} size={52} />
          <View style={{ flex: 1 }}>
            <Text style={[styles.trendTitle, { color: c.text }]} numberOfLines={1}>{s.title}</Text>
            <Text style={[styles.trendMeta, { color: c.muted }]} numberOfLines={1}>{s.author} · {t(`g_${s.genre}`)}</Text>
            <Text style={[styles.trendMeta, { color: c.muted }]}>★ {s.rating} · {s.chapters} {t('chapters')}</Text>
          </View>
        </Press>
      ))}

      {/* New this month */}
      <View style={styles.sechead}>
        <Text style={[styles.secTitle, { color: c.text }]}>{t('newMonth')}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Library')}>
          <Text style={[styles.seeAll, { color: c.gold }]}>{t('seeAll')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <FlatList
      data={gridStories}
      numColumns={3}
      keyExtractor={(s) => String(s.id)}
      ListHeaderComponent={header}
      ListEmptyComponent={<Text style={[styles.empty, { color: c.faint }]}>{t('noResults')}</Text>}
      contentContainerStyle={{ paddingBottom: 120 }}
      columnWrapperStyle={{ paddingHorizontal: 18, justifyContent: 'space-between' }}
      renderItem={({ item }) => (
        <View style={{ marginBottom: 16 }}>
          <Cover story={item} onPress={() => goStory(item)} />
        </View>
      )}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  search: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderWidth: 1, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 4,
    marginHorizontal: 18, marginTop: 16,
  },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 15 },
  bannerWrap: { marginTop: 16, marginHorizontal: 18 },
  banner: { aspectRatio: 16 / 9.4, borderRadius: 24, overflow: 'hidden', position: 'relative' },
  bannerImg: { ...StyleSheet.absoluteFillObject, width: undefined, height: undefined },
  bannerShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(6,26,16,0.25)' },
  bannerText: { position: 'absolute', left: 16, right: 16, bottom: 14 },
  bannerTag: {
    alignSelf: 'flex-start', backgroundColor: 'rgba(87,201,138,0.92)', color: '#06281A',
    fontSize: 11, fontWeight: '800', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999, overflow: 'hidden',
  },
  bannerTitle: { color: '#FFFFFF', fontSize: 19, fontWeight: '800', marginTop: 8 },
  bannerSub: { color: 'rgba(255,255,255,0.85)', fontSize: 12.5, marginTop: 3 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 10 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  sechead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 18, marginTop: 22, marginBottom: 10 },
  secTitle: { fontSize: 19, fontWeight: '800' },
  seeAll: { fontSize: 13, fontWeight: '700' },
  cont: { flexDirection: 'row', gap: 13, alignItems: 'center', borderWidth: 1, borderRadius: 22, padding: 13, marginHorizontal: 18 },
  contTitle: { fontSize: 15, fontWeight: '700' },
  contMeta: { fontSize: 12, fontWeight: '500', marginTop: 2 },
  bar: { height: 5, borderRadius: 3, marginTop: 8, overflow: 'hidden' },
  barFill: { height: 5, backgroundColor: '#2A9A63', borderRadius: 3 },
  contPlay: { fontSize: 18 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginHorizontal: 18 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 13, paddingVertical: 7 },
  chipText: { fontSize: 13, fontWeight: '700' },
  trend: { flexDirection: 'row', gap: 13, alignItems: 'center', padding: 11, borderWidth: 1, borderRadius: 20, marginHorizontal: 18, marginBottom: 10 },
  rank: { fontSize: 25, fontWeight: '800', width: 29, textAlign: 'center' },
  trendTitle: { fontSize: 15, fontWeight: '700' },
  trendMeta: { fontSize: 12, marginTop: 2 },
  empty: { textAlign: 'center', marginTop: 20, paddingHorizontal: 18 },
});
