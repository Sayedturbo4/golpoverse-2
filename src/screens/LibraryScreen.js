// Library — demo month groups + 3-col cover grid, with the app's working
// filters: List / By Month / Genre / Author / Rating / Title. Every filter
// does something (List = rows, By Month = month groups, Genre = genre
// groups + chips, Author/Rating/Title = sorted grid). One FlatList with
// flattened rows (month headers + 3-cover rows) so long lists stay light.
import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LIBRARY_STORIES, MONTH_LABELS } from '../data/stories';
import { useApp } from '../context/AppContext';
import { Cover } from '../components/Cover';
import AppHeader from '../components/AppHeader';
import { SearchIcon } from '../components/Icon';
import { Press, GlassCard } from '../components/Glass';

const FILTERS = ['List', 'By Month', 'Genre', 'Author', 'Rating', 'Title'];
const MONTH_ORDER = [12, 11, 10, 9];

function chunk3(list) {
  const rows = [];
  for (let i = 0; i < list.length; i += 3) rows.push(list.slice(i, i + 3));
  return rows;
}

export default function LibraryScreen({ navigation, route }) {
  const { t, colors: c, setLastTab } = useApp();
  const [filter, setFilter] = useState('By Month');
  const [query, setQuery] = useState('');
  const [genreSel, setGenreSel] = useState('All');

  useFocusEffect(useCallback(() => { setLastTab('Library'); }, [setLastTab]));

  useEffect(() => {
    if (route?.params?.genre) {
      setGenreSel(route.params.genre);
      setFilter('Genre');
    }
  }, [route?.params?.genre]);

  const genres = useMemo(() => ['All', ...new Set(LIBRARY_STORIES.map((s) => s.genre))], []);

  const stories = useMemo(() => {
    let list = LIBRARY_STORIES.filter((s) => (s.title + ' ' + s.author).toLowerCase().includes(query.toLowerCase()));
    if (filter === 'Genre' && genreSel !== 'All') list = list.filter((s) => s.genre === genreSel);
    if (filter === 'Rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (filter === 'Title') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (filter === 'Author') list = [...list].sort((a, b) => a.author.localeCompare(b.author));
    return list;
  }, [filter, query, genreSel]);

  // Flatten into FlatList rows.
  const rows = useMemo(() => {
    const out = [];
    if (filter === 'List') {
      stories.forEach((s) => out.push({ kind: 'list', story: s }));
      return out;
    }
    if (filter === 'By Month') {
      MONTH_ORDER.forEach((m) => {
        const items = stories.filter((s) => s.month === m);
        if (!items.length) return;
        out.push({ kind: 'month', label: `${t(`month${m}`)} 2026`, count: items.length });
        chunk3(items).forEach((items3) => out.push({ kind: 'grid', items: items3 }));
      });
      return out;
    }
    if (filter === 'Genre') {
      [...new Set(stories.map((s) => s.genre))].forEach((g) => {
        const items = stories.filter((s) => s.genre === g);
        out.push({ kind: 'month', label: `${t(`g_${g}`)} · ${items.length} ${t('stories')}`, count: items.length });
        chunk3(items).forEach((items3) => out.push({ kind: 'grid', items: items3 }));
      });
      return out;
    }
    chunk3(stories).forEach((items3) => out.push({ kind: 'grid', items: items3 }));
    return out;
  }, [stories, filter, t]);

  const goStory = (story) => navigation.navigate('StoryDetail', { story });

  const header = (
    <View>
      <AppHeader navigation={navigation} />
      <View style={[styles.titleRow, { marginTop: 20 }]}>
        <Text style={[styles.title, { color: c.text }]}>{t('library')}</Text>
        <Text style={[styles.count, { color: c.muted }]}>{LIBRARY_STORIES.length} {t('stories')}</Text>
      </View>
      <View style={[styles.search, { backgroundColor: c.inputBg, borderColor: c.rim }]}>
        <SearchIcon size={17} color={c.faint} />
        <TextInput
          style={[styles.searchInput, { color: c.text }]}
          placeholder={t('searchPh')}
          placeholderTextColor={c.placeholder}
          value={query}
          onChangeText={setQuery}
        />
      </View>
      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <Press
            key={f}
            onPress={() => setFilter(f)}
            style={[styles.chip, { backgroundColor: filter === f ? c.chipOnBg : c.surface, borderColor: filter === f ? c.chipOnBg : c.rim }]}
          >
            <Text style={[styles.chipText, { color: filter === f ? c.chipOnText : c.text }]}>{f}</Text>
          </Press>
        ))}
      </View>
      {filter === 'Genre' ? (
        <View style={styles.filters}>
          {genres.map((g) => (
            <Press
              key={g}
              onPress={() => setGenreSel(g)}
              style={[styles.chip, { backgroundColor: genreSel === g ? c.chipOnBg : c.surface, borderColor: genreSel === g ? c.chipOnBg : c.rim }]}
            >
              <Text style={[styles.chipText, { color: genreSel === g ? c.chipOnText : c.text }]}>{g === 'All' ? t('all') : t(`g_${g}`)}</Text>
            </Press>
          ))}
        </View>
      ) : null}
    </View>
  );

  return (
    <FlatList
      data={rows}
      keyExtractor={(_, i) => `row-${i}`}
      ListHeaderComponent={header}
      ListEmptyComponent={<Text style={[styles.empty, { color: c.faint }]}>{t('nothingHere')}</Text>}
      contentContainerStyle={{ paddingBottom: 120 }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item }) => {
        if (item.kind === 'month') {
          return <Text style={[styles.month, { color: c.text }]}>{item.label}</Text>;
        }
        if (item.kind === 'list') {
          const s = item.story;
          return (
            <Press onPress={() => goStory(s)} style={{ marginHorizontal: 18, marginBottom: 10 }}>
              <GlassCard>
                <Text style={[styles.listTitle, { color: c.text }]}>{s.title}</Text>
                <Text style={[styles.listMeta, { color: c.muted }]}>{s.author} · ★ {s.rating} · {s.chapters} {t('chapters')} · {MONTH_LABELS[s.month]} 2026</Text>
              </GlassCard>
            </Press>
          );
        }
        return (
          <View style={styles.gridRow}>
            {item.items.map((s) => (
              <Cover key={String(s.id)} story={s} onPress={() => goStory(s)} />
            ))}
            {item.items.length < 3 ? <View style={{ width: 104 }} /> : null}
            {item.items.length < 2 ? <View style={{ width: 104 }} /> : null}
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginHorizontal: 18 },
  title: { fontSize: 22, fontWeight: '800' },
  count: { fontSize: 13, fontWeight: '600' },
  search: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderWidth: 1, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 4,
    marginHorizontal: 18, marginTop: 14,
  },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 15 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginHorizontal: 18, marginTop: 12 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  chipText: { fontSize: 13, fontWeight: '700' },
  month: { fontSize: 16, fontWeight: '800', marginHorizontal: 18, marginTop: 18, marginBottom: 10 },
  gridRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 18, marginBottom: 16 },
  listTitle: { fontSize: 16, fontWeight: '700' },
  listMeta: { marginTop: 4, fontSize: 13 },
  empty: { textAlign: 'center', marginTop: 24 },
});
