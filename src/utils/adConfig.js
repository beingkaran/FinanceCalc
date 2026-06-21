import { Platform } from 'react-native';

// ─── TOGGLE THIS TO TRUE BEFORE PUBLISHING TO THE STORE ───────────────────────
const IS_PRODUCTION = false;

const TEST_IDS = {
  banner: Platform.select({
    ios: 'ca-app-pub-3940256099942544/2934735716',
    android: 'ca-app-pub-3940256099942544/6300978111',
  }),
  interstitial: Platform.select({
    ios: 'ca-app-pub-3940256099942544/4411468910',
    android: 'ca-app-pub-3940256099942544/1033173712',
  }),
};

const PROD_IDS = {
  banner: Platform.select({
    ios: 'YOUR_IOS_BANNER_UNIT_ID',
    android: 'YOUR_ANDROID_BANNER_UNIT_ID',
  }),
  interstitial: Platform.select({
    ios: 'YOUR_IOS_INTERSTITIAL_UNIT_ID',
    android: 'YOUR_ANDROID_INTERSTITIAL_UNIT_ID',
  }),
};

export const AD_UNIT_IDS = IS_PRODUCTION ? PROD_IDS : TEST_IDS;

// Show interstitial every Nth calculation press across all screens
export const INTERSTITIAL_FREQUENCY = 3;
