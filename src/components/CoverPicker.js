// Cover picker — demo openCoverPicker():
// a bottom sheet with the 4 preset covers (2-col grid, current one
// marked) plus "Upload from gallery". Gallery upload uses
// expo-image-picker (already a dependency); if the picker fails, the
// sheet stays open and a toast explains gallery upload needs the app
// build. The chosen cover is what everyone sees on the Profile.
import React from 'react';
import { View, Text, StyleSheet, Modal, TouchableOpacity, Image, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../context/AppContext';
import { COVER_PRESETS } from '../data/covers';
import { GlassButton, Press } from './Glass';

export default function CoverPicker({ visible, onClose }) {
  const { user, setCover, showToast, t, colors: c } = useApp();

  const pickPreset = (key) => {
    setCover(key, null);
    showToast(t('coverUpdated'));
    onClose();
  };

  const pickGallery = async () => {
    try {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!perm.granted) {
        Alert.alert(t('coverTitle'), t('coverSub'));
        return;
      }
      const res = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [16, 9],
        quality: 0.8,
      });
      if (!res.canceled && res.assets?.[0]?.uri) {
        setCover('custom', res.assets[0].uri);
        showToast(t('coverUpdated'));
        onClose();
      }
    } catch (e) {
      showToast(t('soon'));
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.wrap}>
        <TouchableOpacity style={{ flex: 1 }} activeOpacity={1} onPress={onClose} />
        <View style={[styles.sheet, { backgroundColor: c.name === 'light' ? '#F4F7F0' : '#16382A', borderColor: c.rim }]}>
          <Text style={[styles.title, { color: c.text }]}>{t('coverTitle')}</Text>
          <Text style={[styles.sub, { color: c.muted }]}>{t('coverSub')}</Text>
          <Text style={[styles.label, { color: c.text }]}>{t('choosePreset')}</Text>
          <View style={styles.grid}>
            {COVER_PRESETS.map((p) => {
              const active = (user?.cover || 'night') === p.key;
              return (
                <Press
                  key={p.key}
                  onPress={() => pickPreset(p.key)}
                  // Same Pressable-flex fix as the coin packs (see
                  // Glass.js): the 48% width must be on the Pressable.
                  outerStyle={{ width: '48%' }}
                  style={[styles.opt, { borderColor: active ? c.packSelBorder : 'transparent' }]}
                >
                  <Image source={p.source} style={styles.optImg} />
                  <Text style={[styles.optLabel, { color: active ? c.success : c.text }]}>
                    {t(p.labelKey)}{active ? ' ✓' : ''}
                  </Text>
                </Press>
              );
            })}
          </View>
          <GlassButton title={`${t('uploadGallery')}`} onPress={pickGallery} />
          <View style={{ height: 10 }} />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  sheet: {
    borderWidth: 1, borderTopLeftRadius: 28, borderTopRightRadius: 28,
    paddingHorizontal: 18, paddingTop: 18, paddingBottom: 26,
  },
  title: { fontSize: 18, fontWeight: '800' },
  sub: { fontSize: 13, lineHeight: 19, marginTop: 4 },
  label: { fontSize: 13, fontWeight: '700', marginTop: 16, marginBottom: 10 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 12 },
  opt: { borderWidth: 2.5, borderRadius: 17, overflow: 'hidden', marginBottom: 11 },
  optImg: { width: '100%', aspectRatio: 16 / 10 },
  optLabel: { fontSize: 12, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 7 },
});
