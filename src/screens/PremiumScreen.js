// Premium — demo viewPremium: big matte coin, "Buy Coins", balance line
// (1 Coin = $0.01), gift toggle (live receiver lookup + preview,
// "No user found — check the spelling"), all 17 packs in a 2-col grid
// (501 POPULAR pre-selected, 10000 BEST VALUE), gold Buy CTA
// ("Buy 501 Coins · $5.01"), Google Play note. Purchase is demo-mode
// billing (see src/utils/billing.js); coins are added locally.
import React, { useCallback, useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, Switch } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useApp } from '../context/AppContext';
import { COIN_PACKS } from '../data/coinPacks';
import { searchUsers } from '../data/users';
import { CoinPackCard } from '../components/CoinPackCard';
import AppHeader from '../components/AppHeader';
import { GoldCoin, HistoryIcon } from '../components/Icon';
import { GlassButton, Press } from '../components/Glass';
import { buyCoins } from '../utils/billing';
import { genTrxId, genGiftId } from '../data/transactions';

export default function PremiumScreen({ navigation }) {
  const { user, addCoins, addTxn, t, colors: c, showToast, setLastTab } = useApp();
  const [giftOn, setGiftOn] = useState(false);
  const [giftQuery, setGiftQuery] = useState('');
  const [selPack, setSelPack] = useState(10); // demo default: 501 POPULAR

  useFocusEffect(useCallback(() => { setLastTab('Premium'); }, [setLastTab]));

  const giftResults = giftOn ? searchUsers(giftQuery) : [];
  const giftUser = giftResults.find((u) => u.username === giftQuery.trim().replace(/^@/, '').toLowerCase());
  const giftHint = !giftQuery.trim()
    ? ''
    : giftUser
      ? `✓ @${giftUser.username} — ${t('giftFound')}`
      : t('giftNotFound');

  const buyLabel = () => `${t('buy')} ${COIN_PACKS[selPack].coins.toLocaleString()} ${t('coinsWord')} · $${COIN_PACKS[selPack].price.toFixed(2)}`;

  const doBuy = async () => {
    const pack = COIN_PACKS[selPack];
    if (giftOn) {
      const v = giftQuery.trim().replace(/^@/, '').toLowerCase();
      if (!giftUser) { showToast(t('giftFirst')); return; }
      await buyCoins(pack, { giftTo: giftUser });
      // A gift is paid in dollars — the buyer's own coin balance
      // does not change, but the gift is recorded in Coin History.
      addTxn({ type: 'gift', dir: 'out', user: v, amt: -pack.coins, id: genGiftId() });
      showToast(`${pack.coins.toLocaleString()} ${t('coinsWord')} ${t('gifted')} @${v}`);
      return;
    }
    await buyCoins(pack);
    addTxn({ type: 'purchase', pack: pack.coins, usd: pack.price, amt: pack.coins, id: genTrxId() });
    addCoins(pack.coins);
    showToast(`${pack.coins.toLocaleString()} ${t('coinsWord')} ${t('coinsAdded')}`);
  };

  const header = (
    <View>
      <AppHeader navigation={navigation} />
      <View style={{ alignItems: 'center', marginTop: 22, marginBottom: 4 }}>
        <GoldCoin size={56} />
        <Text style={[styles.title, { color: c.text }]}>{t('buyCoins')}</Text>
        <Text style={[styles.balance, { color: c.muted }]}>
          {t('balance')}: <Text style={{ color: c.gold, fontWeight: '800' }}>{user?.coins ?? 250}</Text> {t('coinsWord')} · 1 Coin = $0.01
        </Text>
      </View>

      <View style={[styles.toggle, { backgroundColor: c.surface, borderColor: c.rim }]}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.toggleTitle, { color: c.text }]}>{t('gift')}</Text>
          <Text style={[styles.toggleSub, { color: c.muted }]}>{giftOn ? t('giftRecv') : t('giftOwn')}</Text>
        </View>
        <Switch
          value={giftOn}
          onValueChange={(v) => { setGiftOn(v); setGiftQuery(''); }}
          trackColor={{ false: c.switchOff, true: c.green }}
          thumbColor="#FFFFFF"
        />
      </View>

      {giftOn ? (
        <View style={{ paddingHorizontal: 18, marginTop: 14 }}>
          <Text style={[styles.label, { color: c.text }]}>{t('receiver')}</Text>
          <View style={[styles.input, { backgroundColor: c.inputBg, borderColor: c.rim }]}>
            <TextInput
              style={{ flex: 1, color: c.text, paddingVertical: 13, fontSize: 15 }}
              placeholder="@username"
              placeholderTextColor={c.placeholder}
              value={giftQuery}
              onChangeText={setGiftQuery}
              autoCapitalize="none"
            />
          </View>
          {giftHint ? (
            <Text style={[styles.hint, { color: giftUser ? c.success : c.danger }]}>{giftHint}</Text>
          ) : null}
          {giftResults.map((u) => (
            <View key={u.username} style={[styles.userRow, { borderBottomColor: c.rimSoft }]}>
              <View style={[styles.userAvatar, { backgroundColor: c.surfaceStrong, borderColor: c.rim }]}>
                <Text style={[styles.userAvatarText, { color: c.text }]}>{u.name.charAt(0)}</Text>
              </View>
              <View>
                <Text style={[styles.userName, { color: c.text }]}>{u.name}</Text>
                <Text style={{ color: c.muted }}>@{u.username}</Text>
              </View>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );

  const footer = (
    <View style={{ paddingHorizontal: 18 }}>
      <GlassButton title={buyLabel()} onPress={doBuy} gold style={{ marginTop: 18 }} />
      <Text style={[styles.payNote, { color: c.faint }]}>{t('payNote')}</Text>
      <Press
        onPress={() => navigation.navigate('CoinHistory')}
        style={[styles.histRow, { backgroundColor: c.surface, borderColor: c.rim }]}
      >
        <View style={[styles.mi, { backgroundColor: '#7D8F6A' }]}><HistoryIcon size={19} color="#FFFFFF" /></View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.histTitle, { color: c.text }]}>{t('purchaseHistory')}</Text>
          <Text style={[styles.histSub, { color: c.faint }]}>{t('coinHistorySub')}</Text>
        </View>
        <Text style={{ color: c.muted, fontSize: 18 }}>›</Text>
      </Press>
    </View>
  );

  return (
    <FlatList
      data={COIN_PACKS}
      numColumns={2}
      keyExtractor={(p) => String(p.coins)}
      ListHeaderComponent={header}
      ListFooterComponent={footer}
      contentContainerStyle={{ paddingBottom: 120 }}
      columnWrapperStyle={{ paddingHorizontal: 13 }}
      showsVerticalScrollIndicator={false}
      renderItem={({ item, index }) => (
        <CoinPackCard pack={item} selected={index === selPack} onPress={() => setSelPack(index)} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 23, fontWeight: '700', marginTop: 10 },
  balance: { fontSize: 13, fontWeight: '500', marginTop: 4 },
  toggle: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderRadius: 20, padding: 16, marginHorizontal: 18, marginTop: 18,
  },
  toggleTitle: { fontSize: 15, fontWeight: '700' },
  toggleSub: { fontSize: 12.5, marginTop: 2 },
  label: { fontWeight: '700', marginBottom: 6 },
  input: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 16, paddingHorizontal: 13 },
  hint: { marginTop: 8, fontWeight: '700' },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, borderBottomWidth: 1 },
  userAvatar: { width: 42, height: 42, borderRadius: 21, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  userAvatarText: { fontWeight: '800', fontSize: 18 },
  userName: { fontWeight: '700' },
  payNote: { textAlign: 'center', fontSize: 12, fontWeight: '500', marginTop: 12 },
  histRow: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    borderWidth: 1, borderRadius: 18, paddingHorizontal: 14, paddingVertical: 12, marginTop: 16,
  },
  mi: { width: 37, height: 37, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  histTitle: { fontSize: 14.5, fontWeight: '600' },
  histSub: { fontSize: 11.5, marginTop: 1 },
});
