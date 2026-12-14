// Badge shop — demo viewBadges:
// Verified (200), Premium reader (300), Bookworm (120), Early reader
// (180). Buying deducts coins, writes a Coin History entry and equips
// the badge beside the name. One badge equipped at a time — tapping an
// owned badge equips it, tapping the equipped one takes it off.
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { BADGES, badgeNameKey, badgeSubKey } from '../data/badges';
import { GoldCoin, BadgeIcon } from '../components/Icon';
import { Press } from '../components/Glass';
import TabBar from '../components/TabBar';

export default function BadgesScreen({ navigation }) {
  const { user, buyBadge, equipBadge, t, colors: c, showToast, lastTab } = useApp();
  const insets = useSafeAreaInsets();

  const onBuy = (id) => {
    const res = buyBadge(id);
    if (!res.ok) {
      showToast(res.notEnough ? t('notEnough') : t('soon'));
      return;
    }
    showToast(`${t(badgeNameKey(id))} ${t('badgeBought')}`);
  };

  const onEquip = (id) => {
    const was = !!user?.badges?.[id]?.equipped;
    equipBadge(id);
    showToast(t(was ? 'badgeOff' : 'badgeOn'));
  };

  const header = (
    <View>
      <View style={[styles.backHead, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={[styles.back, { color: c.muted }]}>‹</Text></TouchableOpacity>
        <Text style={[styles.backTitle, { color: c.text }]}>{t('badges')}</Text>
        <View style={{ width: 24 }} />
      </View>
      <Text style={[styles.intro, { color: c.muted }]}>
        {t('badgesSub')} {t('balance')}: <Text style={{ color: c.gold, fontWeight: '800' }}>{user?.coins ?? 250}</Text> {t('coinsWord')}
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={BADGES}
        keyExtractor={(b) => b.id}
        ListHeaderComponent={header}
        contentContainerStyle={{ paddingHorizontal: 18, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const owned = !!user?.badges?.[item.id]?.owned;
          const equipped = !!user?.badges?.[item.id]?.equipped;
          return (
            <View style={[styles.row, { backgroundColor: c.surface, borderColor: c.rim }]}>
              <BadgeIcon id={item.id} size={44} />
              <View style={{ flex: 1, minWidth: 0 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={[styles.name, { color: c.text }]}>{t(badgeNameKey(item.id))}</Text>
                  {owned && equipped ? <BadgeIcon id={item.id} size={16} /> : null}
                </View>
                <Text style={[styles.desc, { color: c.faint }]}>{t(badgeSubKey(item.id))}</Text>
                <View style={styles.price}>
                  <GoldCoin size={17} />
                  <Text style={[styles.priceText, { color: c.gold }]}>{item.price} {t('coinsWord')}</Text>
                </View>
              </View>
              {!owned ? (
                <Press onPress={() => onBuy(item.id)} style={[styles.buyBtn, { backgroundColor: c.coin.soft, borderColor: c.coin.rim }]}>
                  <Text style={[styles.buyText, { color: c.goldText }]}>{t('buy')} · {item.price}</Text>
                </Press>
              ) : (
                <Press
                  onPress={() => onEquip(item.id)}
                  style={[
                    styles.buyBtn,
                    equipped
                      ? { backgroundColor: c.greenSoft, borderColor: c.greenBorder }
                      : { backgroundColor: c.surfaceStrong, borderColor: c.rim },
                  ]}
                >
                  <Text style={[styles.buyText, { color: equipped ? c.success : c.text }]}>{equipped ? t('equipped') : t('equip')}</Text>
                </Press>
              )}
            </View>
          );
        }}
      />
      <TabBar navigation={navigation} active={lastTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  backHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { fontSize: 28, fontWeight: '700', paddingHorizontal: 4 },
  backTitle: { fontSize: 17, fontWeight: '800' },
  intro: { fontSize: 13.5, lineHeight: 21, marginTop: 10, marginBottom: 14 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: 13,
    borderWidth: 1, borderRadius: 20, padding: 15, marginBottom: 11,
  },
  name: { fontSize: 15, fontWeight: '700' },
  desc: { fontSize: 12, lineHeight: 17, marginTop: 3 },
  price: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 6 },
  priceText: { fontSize: 12.5, fontWeight: '700' },
  buyBtn: {
    borderWidth: 1, borderRadius: 13, paddingHorizontal: 13,
    height: 42, alignItems: 'center', justifyContent: 'center', minWidth: 86,
  },
  buyText: { fontSize: 13, fontWeight: '700' },
});
