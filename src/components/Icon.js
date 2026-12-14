// Vector icons — the demo uses inline SVGs only, never emoji.
// All icons are stroke-based (stroke currentColor, 1.9 width) on a 24x24
// grid, matching the demo's open-book / house / crown / magnifier / gear /
// logout paths. GoldCoin is the demo's "G" coin, in the user's chosen
// coin style (sage default).
import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Path, Circle, Line, Rect, Defs, RadialGradient, Stop } from 'react-native-svg';
import { useApp } from '../context/AppContext';
import { COIN_STYLES } from '../utils/theme';

function S({ size = 23, color = '#FFFFFF', style, children }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
    >
      {children}
    </Svg>
  );
}

// Demo open-book logo (23x23, stroke currentColor, width 1.9).
export function BookIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <Path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </S>
  );
}

// Demo house tab: M4 11.5L12 4l8 7.5 + M6 10v9.5h12V10.
export function HomeIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M4 11.5 12 4l8 7.5" />
      <Path d="M6 10v9.5h12V10" />
    </S>
  );
}

export function CrownIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M3.5 8.5 7.5 5l4.5 4 4.5-4 4 3.5L20 18H4L3.5 8.5z" />
      <Path d="M6 21h12" />
    </S>
  );
}

// Demo magnifier: circle cx=11 cy=11 r=7 + line to 20,20.
export function SearchIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Circle cx="11" cy="11" r="7" />
      <Line x1="16.2" y1="16.2" x2="20.5" y2="20.5" />
    </S>
  );
}

// Demo gear: circle r=3.2 + 8 spokes.
export function SettingsIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Circle cx="12" cy="12" r="3.2" />
      <Line x1="18.2" y1="12" x2="21.5" y2="12" />
      <Line x1="16.38" y1="16.38" x2="18.72" y2="18.72" />
      <Line x1="12" y1="18.2" x2="12" y2="21.5" />
      <Line x1="7.62" y1="16.38" x2="5.28" y2="18.72" />
      <Line x1="5.8" y1="12" x2="2.5" y2="12" />
      <Line x1="7.62" y1="7.62" x2="5.28" y2="5.28" />
      <Line x1="12" y1="5.8" x2="12" y2="2.5" />
      <Line x1="16.38" y1="7.62" x2="18.72" y2="5.28" />
    </S>
  );
}

// Demo logout arrow.
export function LogoutIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <Path d="M16 17l5-5-5-5" />
      <Path d="M21 12H9" />
    </S>
  );
}

export function LockIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Rect x="5" y="11" width="14" height="9" rx="2" />
      <Path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </S>
  );
}

export function DownloadIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M12 3v12" />
      <Path d="M6 11l6 6 6-6" />
      <Path d="M4 21h16" />
    </S>
  );
}

export function BellIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <Path d="M13.7 21a2 2 0 0 1-3.4 0" />
    </S>
  );
}

export function WifiIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M5 12.55a11 11 0 0 1 14.08 0" />
      <Path d="M1.42 9a16 16 0 0 1 21.16 0" />
      <Path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
      <Line x1="12" y1="20" x2="12.01" y2="20" />
    </S>
  );
}

export function CameraIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <Circle cx="12" cy="13" r="4" />
    </S>
  );
}

export function CodeIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M16 18l6-6-6-6" />
      <Path d="M8 6l-6 6 6 6" />
    </S>
  );
}

// Fake-QR placeholder for the 2FA setup box (drawn, not an emoji glyph).
export function QrIcon({ size = 64, color = '#FFFFFF', style }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.6} style={style}>
      <Rect x="3" y="3" width="6.5" height="6.5" rx="1" />
      <Rect x="5" y="5" width="2.5" height="2.5" fill={color} stroke="none" />
      <Rect x="14.5" y="3" width="6.5" height="6.5" rx="1" />
      <Rect x="16.5" y="5" width="2.5" height="2.5" fill={color} stroke="none" />
      <Rect x="3" y="14.5" width="6.5" height="6.5" rx="1" />
      <Rect x="5" y="16.5" width="2.5" height="2.5" fill={color} stroke="none" />
      <Rect x="11" y="4" width="2" height="2" fill={color} stroke="none" />
      <Rect x="11" y="11" width="2.5" height="2.5" fill={color} stroke="none" />
      <Rect x="15" y="11" width="2" height="2" fill={color} stroke="none" />
      <Rect x="18.5" y="11" width="2.5" height="2.5" fill={color} stroke="none" />
      <Rect x="11" y="15" width="2" height="2" fill={color} stroke="none" />
      <Rect x="11" y="19" width="2" height="2" fill={color} stroke="none" />
      <Rect x="15" y="15" width="2" height="2" fill={color} stroke="none" />
      <Rect x="18.5" y="15" width="2" height="2" fill={color} stroke="none" />
      <Rect x="15" y="19" width="2.5" height="2.5" fill={color} stroke="none" />
      <Rect x="19" y="19" width="2" height="2" fill={color} stroke="none" />
    </Svg>
  );
}

// Demo sun (theme toggle): circle + 8 rays.
export function SunIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Circle cx="12" cy="12" r="4" />
      <Line x1="12" y1="1" x2="12" y2="3" />
      <Line x1="12" y1="21" x2="12" y2="23" />
      <Line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <Line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <Line x1="1" y1="12" x2="3" y2="12" />
      <Line x1="21" y1="12" x2="23" y2="12" />
      <Line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <Line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </S>
  );
}

// Demo moon (theme toggle): crescent path.
export function MoonIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </S>
  );
}

export function MailIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Rect x="2" y="4" width="20" height="16" rx="2" />
      <Path d="M22 6l-10 7L2 6" />
    </S>
  );
}

export function ShieldIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </S>
  );
}

export function CheckIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M20 6L9 17l-5-5" />
    </S>
  );
}

export function LangIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Circle cx="12" cy="12" r="10" />
      <Line x1="2" y1="12" x2="22" y2="12" />
      <Path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </S>
  );
}

export function WalletIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
      <Path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
      <Path d="M18 12a2 2 0 0 0 0 4h4v-4z" />
    </S>
  );
}

// Demo coin — SAGE by default (demo .gcoin): soft sage-green disc,
// radial gradient (42%/38% highlight), thin dark rim, faint inner ring,
// sharp DEEP-GREEN "G" (#173d27) that stays legible even at 20px —
// no gold glare. `variant` overrides the user's saved coin style
// (used by the Settings coin-style picker previews).
export function GoldCoin({ size = 18, style, variant }) {
  const app = useApp();
  const key = variant || app?.coinStyle || 'sage';
  const pal = COIN_STYLES[key] || COIN_STYLES.sage;
  const gid = `gcoin-${key}-${size}`;
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2 }, style]}>
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Defs>
          <RadialGradient id={gid} cx="42%" cy="38%" r="75%">
            <Stop offset="0%" stopColor={pal.a} />
            <Stop offset="52%" stopColor={pal.b} />
            <Stop offset="82%" stopColor={pal.c} />
            <Stop offset="100%" stopColor={pal.d} />
          </RadialGradient>
        </Defs>
        <Circle cx="12" cy="12" r="11.4" fill={`url(#${gid})`} stroke={pal.rim} strokeWidth="1.2" />
        <Circle cx="12" cy="12" r="9" fill="none" stroke={pal.ring} strokeWidth="1.2" />
      </Svg>
      <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: pal.g, fontWeight: '800', fontSize: size * 0.56, lineHeight: size * 0.64 }}>G</Text>
      </View>
    </View>
  );
}

// Hamburger (3-line) menu — demo I.menu.
export function MenuIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Line x1="3" y1="6" x2="21" y2="6" />
      <Line x1="3" y1="12" x2="21" y2="12" />
      <Line x1="3" y1="18" x2="21" y2="18" />
    </S>
  );
}

// Clock / history — demo I.history.
export function HistoryIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Circle cx="12" cy="12" r="9" />
      <Path d="M12 7v5l3 2" />
    </S>
  );
}

// Gift box — demo I.gift.
export function GiftIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Rect x="4" y="10" width="16" height="10" rx="1.5" />
      <Path d="M12 10v10" />
      <Path d="M3.5 6.5h17V10h-17z" />
      <Path d="M12 6.5a2.8 2.8 0 1 1 2.8-2.8c0 1.9-2.8 2.8-2.8 2.8z" />
      <Path d="M12 6.5a2.8 2.8 0 1 0-2.8-2.8c0 1.9 2.8 2.8 2.8 2.8z" />
    </S>
  );
}

// Pencil (edit profile) — demo I.pencil.
export function PencilIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M16.5 4.5l3 3L8 19l-4 1 1-4z" />
      <Path d="M14.5 6.5l3 3" />
    </S>
  );
}

// Medal / award (badges) — demo I.award.
export function AwardIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Circle cx="12" cy="9" r="5.5" />
      <Path d="M9 13.5L7.5 21l4.5-2.6L16.5 21 15 13.5" />
    </S>
  );
}

// Upload (gallery cover upload) — demo I.upload.
export function UploadIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M12 16V5" />
      <Path d="M7.5 9L12 4.5 16.5 9" />
      <Path d="M4.5 19.5h15" />
    </S>
  );
}

// Sunrise (Early reader badge) — demo badgeGlyph.early.
export function SunriseIcon({ size = 23, color = '#FFFFFF', style }) {
  return (
    <S size={size} color={color} style={style}>
      <Path d="M5 17a7 7 0 0 1 14 0" />
      <Path d="M12 4.5V7" />
      <Path d="M4.8 9l1.8 1.2" />
      <Path d="M19.2 9l-1.8 1.2" />
      <Path d="M3.5 20.5h17" />
    </S>
  );
}

// Badge glyph — demo badgeGlyph: verified = check, premium = crown,
// bookworm = open book, early = sunrise. Drawn in a solid coloured
// circle so it reads at 16px beside a name and at 40px in the shop.
export const BADGE_COLORS = {
  verified: '#3578BD',
  premium: '#C79A3D',
  bookworm: '#2A9A63',
  early: '#AD4A70',
};

export function BadgeIcon({ id, size = 20, style }) {
  const bg = BADGE_COLORS[id] || '#2A9A63';
  const glyphSize = Math.round(size * 0.62);
  return (
    <View style={[{ width: size, height: size, borderRadius: size / 2, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }, style]}>
      {id === 'verified' ? (
        <CheckIcon size={glyphSize} color="#FFFFFF" />
      ) : id === 'premium' ? (
        <CrownIcon size={glyphSize} color="#FFFFFF" />
      ) : id === 'bookworm' ? (
        <BookIcon size={glyphSize} color="#FFFFFF" />
      ) : (
        <SunriseIcon size={glyphSize} color="#FFFFFF" />
      )}
    </View>
  );
}
