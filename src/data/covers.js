// Profile cover presets — copied from the fixed-UI demo (coverPresets).
// Night forest is the default cover; the other three are the banner
// photos. Note: profile-cover.jpg and banner-1.jpg are the same image
// in the app bundle (the demo's cover and moon banner are the same
// picture), so the Night and Moonlit presets look identical.
export const COVER_PRESETS = [
  { key: 'night', labelKey: 'coverNight', source: require('../../assets/profile-cover.jpg') },
  { key: 'moon', labelKey: 'coverMoon', source: require('../../assets/banner-1.jpg') },
  { key: 'city', labelKey: 'coverCity', source: require('../../assets/banner-2.jpg') },
  { key: 'river', labelKey: 'coverRiver', source: require('../../assets/banner-3.jpg') },
];

// Resolve the image source for a user's cover choice.
// user.cover is a preset key ('night' | 'moon' | 'city' | 'river') or
// 'custom'; a custom cover stores its gallery uri in user.coverUri.
export function coverSourceFor(user) {
  if (user?.cover === 'custom' && user?.coverUri) return { uri: user.coverUri };
  const preset = COVER_PRESETS.find((p) => p.key === (user?.cover || 'night'));
  return (preset || COVER_PRESETS[0]).source;
}
