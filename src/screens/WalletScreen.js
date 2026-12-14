// Wallet & gifts — demo viewWallet:
// big coin + balance, Buy Coins CTA, a ghost button to the full coin
// history, then the purchase history (pack purchases only) with a
// "View full coin history" link.
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { GoldCoin } from '../components/Icon';
import { GlassButton, Press } from '../components/Glass';
import TabBar from '../components/TabBar';

export default function WalletScreen({ navigation }) {
  const { user, txns, t, colors: c, lastTab } = useApp();
  const insets = useSafeAreaInsets();
  const purchases = txns.filter((tx) => tx.type === 'purchase');

  const header = (
    <View>
      <View style={[styles.backHead, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={[styles.back, { color: c.muted }]}>‹</Text></TouchableOpacity>
        <Text style={[styles.backTitle, { color: c.text }]}>{t('wallet')}</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.bal}>
        <GoldCoin size={60} />
        <Text style={[styles.balNum, { color: c.text }]}>{user?.coins ?? 250} {t('coinsWord')}</Text>
        <Text style={[styles.balSub, { color: c.muted }]}>{t('walletBalance')} · 1 Coin = $0.01</Text>
      </View>

      <GlassButton title={t('buyCoins')} gold onPress={() => navigation.navigate('Main', { screen: 'Premium' })} style={{ marginTop: 14 }} />
      <Press onPress={() => navigation.navigate('CoinHistory')} style={[styles.ghost, { borderColor: c.rim, backgroundColor: c.surface }]}>
        <Text style={[styles.ghostText, { color: c.text }]}>{t('coinHistory')}</Text>
      </Press>

      <View style={styles.sechead}>
        <Text style={[styles.secTitle, { color: c.text }]}>{t('purchaseHistory')}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('CoinHistory')}>
          <Text style={[styles.seeAll, { color: c.gold }]}>{t('viewFullHistory')}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={purchases}
        keyExtractor={(_, i) => `pur-${i}`}
        ListHeaderComponent={header}
        ListEmptyComponent={<Text style={[styles.empty, { color: c.faint }]}>{t('noPurchases')}</Text>}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={[styles.txrow, { backgroundColor: c.surface, borderColor: c.rim }]}>
            <GoldCoin size={40} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={[styles.txTitle, { color: c.text }]} numberOfLines={2}>
                {item.pack.toLocaleString()} {t('coinsWord')} · {t('packBought')}
              </Text>
              <Text style={[styles.txSub, { color: c.faint }]}>
                ${item.usd.toFixed(2)} · Google Play{'\n'}TRX {item.id}{'\n'}{item.date}
              </Text>
            </View>
            <Text style={[styles.amt, { color: c.success }]}>
              +{item.amt.toLocaleString()}
              <Text style={styles.amtSmall}> {t('coinsWord')}</Text>
            </Text>
          </View>
        )}
      />
      <TabBar navigation={navigation} active={lastTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  backHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { fontSize: 28, fontWeight: '700', paddingHorizontal: 4 },
  backTitle: { fontSize: 17, fontWeight: '800' },
  bal: { alignItems: 'center', marginTop: 22 },
  balNum: { fontSize: 22, fontWeight: '800', marginTop: 12 },
  balSub: { fontSize: 13, marginTop: 4 },
  ghost: {
    borderWidth: 1, borderRadius: 999, paddingVertical: 12,
    alignItems: 'center', marginTop: 10,
  },
  ghostText: { fontWeight: '700', fontSize: 15 },
  sechead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 22, marginBottom: 10 },
  secTitle: { fontSize: 19, fontWeight: '800' },
  seeAll: { fontSize: 13, fontWeight: '700' },
  txrow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderRadius: 20, padding: 14, marginBottom: 10,
  },
  txTitle: { fontSize: 14.5, fontWeight: '700', lineHeight: 19 },
  txSub: { fontSize: 12, lineHeight: 17, marginTop: 3 },
  amt: { fontSize: 15, fontWeight: '800' },
  amtSmall: { fontSize: 11, fontWeight: '600' },
  empty: { textAlign: 'center', marginTop: 30 },
});
