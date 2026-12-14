// Coin pack card — demo `.pack`: big matte coin on top, coins number,
// "Coins" label, price pill. Selected pack gets the gold border + tint.
// POPULAR (501) and BEST VALUE (10000) tags float above the card.
import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useApp } from '../context/AppContext';
import { formatPrice } from '../data/coinPacks';
import { GoldCoin } from './Icon';
import { Press } from './Glass';

export const CoinPackCard = memo(function CoinPackCard({ pack, selected, onPress }) {
  const { colors: c, t } = useApp();
  return (
    <Press
      onPress={onPress}
      // BUG FIX (build #1): flex + margin MUST be on the Pressable (see
      // Glass.js). 360dp phone: row is 334 wide (wrapper padding 13) so
      // each column is 167 and the card is 157 — "51 Coins" never wraps.
      outerStyle={{ flex: 1, margin: 5 }}
      style={[
        styles.card,
        {
          backgroundColor: c.card,
          borderColor: selected ? c.packSelBorder : c.rimSoft,
          ...(selected ? { backgroundColor: c.packSelBg } : null),
        },
      ]}
    >
      {pack.tag ? (
        <Text style={[styles.tag, { backgroundColor: c.coin.soft, color: c.goldText }]}>
          {pack.tag === 'POPULAR' ? t('mostPopular') : t('bestValue')}
        </Text>
      ) : null}
      <GoldCoin size={39} />
      <Text style={[styles.coins, { color: c.text }]}>{pack.coins.toLocaleString()}</Text>
      <Text style={[styles.label, { color: c.muted }]}>{t('coinsWord')}</Text>
      <View style={[styles.price, { backgroundColor: c.priceBg }]}>
        <Text style={[styles.priceText, { color: c.priceText }]}>{formatPrice(pack.price)}</Text>
      </View>
    </Press>
  );
});

const styles = StyleSheet.create({
  card: {
    borderWidth: 1.5,
    borderRadius: 21,
    paddingVertical: 18,
    paddingHorizontal: 14,
    alignItems: 'center',
    minHeight: 168,
  },
  tag: {
    position: 'absolute', top: -9,
    fontSize: 10, fontWeight: '800',
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999, overflow: 'hidden',
  },
  coins: { fontSize: 20, fontWeight: '800', marginTop: 8 },
  label: { fontSize: 12, marginTop: 2 },
  price: { borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5, marginTop: 10 },
  priceText: { fontSize: 13, fontWeight: '700' },
});
