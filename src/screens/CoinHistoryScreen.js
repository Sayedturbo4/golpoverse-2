// Coin History — demo viewHistory:
// three total cards (Bought · $X / Spent / Gifts received), filter chips
// All / Purchases / Gifts / Spent, then every transaction: pack
// purchases with $ amount, TRX id (GPA.…), date; gifts sent/received;
// coins spent on unlocks and badges. Buying a pack, sending a gift,
// unlocking a chapter or buying a badge adds a new row at the top.
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { txnTotals } from '../data/transactions';
import { badgeNameKey } from '../data/badges';
import { GoldCoin, GiftIcon, AwardIcon, BookIcon } from '../components/Icon';
import { Press } from '../components/Glass';
import TabBar from '../components/TabBar';

const FILTERS = [
  { key: 'all', labelKey: 'all' },
  { key: 'purchase', labelKey: 'fPurchases' },
  { key: 'gift', labelKey: 'fGifts' },
  { key: 'spent', labelKey: 'fSpent' },
];

function TxnRow({ tx }) {
  const { t, colors: c } = useApp();
  let icon;
  let title;
  let sub;
  if (tx.type === 'purchase') {
    icon = <GoldCoin size={40} />;
    title = `${tx.pack.toLocaleString()} ${t('coinsWord')} · ${t('packBought')}`;
    sub = `$${(tx.usd || 0).toFixed(2)} · Google Play\nTRX ${tx.id}\n${tx.date}`;
  } else if (tx.type === 'gift') {
    const bg = tx.dir === 'in' ? '#2A9A63' : '#AD4A70';
    icon = (
      <View style={[styles.tic, { backgroundColor: bg }]}>
        <GiftIcon size={19} color="#FFFFFF" />
      </View>
    );
    title = `${tx.dir === 'in' ? t('giftFrom') : t('giftTo')} @${tx.user}`;
    sub = `${tx.id}\n${tx.date}`;
  } else if (tx.kind === 'badge') {
    icon = (
      <View style={[styles.tic, { backgroundColor: '#A87F34' }]}>
        <AwardIcon size={19} color="#FFFFFF" />
      </View>
    );
    title = `${t(badgeNameKey(tx.badge))} · ${t('badgeSpend')}`;
    sub = tx.date;
  } else {
    icon = (
      <View style={[styles.tic, { backgroundColor: '#3578BD' }]}>
        <BookIcon size={19} color="#FFFFFF" />
      </View>
    );
    title = tx.title;
    sub = `${t('unlockSpend')}\n${tx.date}`;
  }
  const plus = tx.amt > 0;
  return (
    <View style={[styles.txrow, { backgroundColor: c.surface, borderColor: c.rim }]}>
      {icon}
      <View style={{ flex: 1, minWidth: 0 }}>
        <Text style={[styles.txTitle, { color: c.text }]} numberOfLines={2}>{title}</Text>
        <Text style={[styles.txSub, { color: c.faint }]}>{sub}</Text>
      </View>
      <Text style={[styles.amt, { color: plus ? c.success : c.danger }]}>
        {plus ? '+' : '−'}{Math.abs(tx.amt).toLocaleString()}
        <Text style={styles.amtSmall}> {t('coinsWord')}</Text>
      </Text>
    </View>
  );
}

export default function CoinHistoryScreen({ navigation }) {
  const { txns, t, colors: c, lastTab } = useApp();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState('all');
  const tot = txnTotals(txns);
  const list = filter === 'all' ? txns : txns.filter((tx) => tx.type === filter);

  const header = (
    <View>
      <View style={[styles.backHead, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={[styles.back, { color: c.muted }]}>‹</Text></TouchableOpacity>
        <Text style={[styles.backTitle, { color: c.text }]}>{t('coinHistory')}</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.sumgrid}>
        <View style={[styles.stat, { backgroundColor: c.surface, borderColor: c.rim }]}>
          <Text style={[styles.statNum, { color: c.text }]}>{tot.bought.toLocaleString()}</Text>
          <Text style={[styles.statLabel, { color: c.muted }]}>{t('boughtTotal')} · ${tot.usd.toFixed(2)}</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: c.surface, borderColor: c.rim }]}>
          <Text style={[styles.statNum, { color: c.text }]}>{tot.spent.toLocaleString()}</Text>
          <Text style={[styles.statLabel, { color: c.muted }]}>{t('spentTotal')}</Text>
        </View>
        <View style={[styles.stat, { backgroundColor: c.surface, borderColor: c.rim }]}>
          <Text style={[styles.statNum, { color: c.text }]}>{tot.giftIn.toLocaleString()}</Text>
          <Text style={[styles.statLabel, { color: c.muted }]}>{t('giftInTotal')}</Text>
        </View>
      </View>

      <View style={styles.chips}>
        {FILTERS.map((f) => (
          <Press
            key={f.key}
            onPress={() => setFilter(f.key)}
            style={[styles.chip, { backgroundColor: filter === f.key ? c.chipOnBg : c.surface, borderColor: filter === f.key ? c.chipOnBg : c.rim }]}
          >
            <Text style={[styles.chipText, { color: filter === f.key ? c.chipOnText : c.text }]}>{t(f.labelKey)}</Text>
          </Press>
        ))}
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={list}
        keyExtractor={(_, i) => `tx-${i}`}
        ListHeaderComponent={header}
        ListEmptyComponent={<Text style={[styles.empty, { color: c.faint }]}>{t('noTxns')}</Text>}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <TxnRow tx={item} />}
      />
      <TabBar navigation={navigation} active={lastTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  backHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { fontSize: 28, fontWeight: '700', paddingHorizontal: 4 },
  backTitle: { fontSize: 17, fontWeight: '800' },
  sumgrid: { flexDirection: 'row', gap: 10, marginTop: 18 },
  stat: { flex: 1, borderWidth: 1, borderRadius: 18, padding: 13, alignItems: 'center' },
  statNum: { fontSize: 19, fontWeight: '800' },
  statLabel: { fontSize: 11, marginTop: 3, textAlign: 'center' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 16, marginBottom: 14 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 13, paddingVertical: 7 },
  chipText: { fontSize: 13, fontWeight: '700' },
  txrow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderRadius: 20, padding: 14, marginBottom: 10,
  },
  tic: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  txTitle: { fontSize: 14.5, fontWeight: '700', lineHeight: 19 },
  txSub: { fontSize: 12, lineHeight: 17, marginTop: 3 },
  amt: { fontSize: 15, fontWeight: '800' },
  amtSmall: { fontSize: 11, fontWeight: '600' },
  empty: { textAlign: 'center', marginTop: 30 },
});
