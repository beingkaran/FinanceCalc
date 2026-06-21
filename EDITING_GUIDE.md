# FinCalc Pro — Editing Guide

Quick reference for the most common changes you'll want to make after launch.

---

## 1. Go Live with Real AdMob IDs

### Step A — Get your IDs
1. Sign in to [admob.google.com](https://admob.google.com)
2. Create an app for **Android** and **iOS** separately
3. Under each app, create two Ad Units: **Banner** and **Interstitial**
4. Copy the four Ad Unit IDs and the two App IDs

### Step B — Update `app.json` (App IDs)
```json
"plugins": [
  [
    "react-native-google-mobile-ads",
    {
      "androidAppId": "ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX",
      "iosAppId":     "ca-app-pub-XXXXXXXXXXXXXXXX~XXXXXXXXXX"
    }
  ]
]
```

### Step C — Update `src/utils/adConfig.js` (Ad Unit IDs)
```js
const IS_PRODUCTION = true;   // ← flip this

const PROD_IDS = {
  banner: Platform.select({
    ios:     'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
    android: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
  }),
  interstitial: Platform.select({
    ios:     'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
    android: 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX',
  }),
};
```

---

## 2. Change Interstitial Ad Frequency

File: `src/utils/adConfig.js`

```js
export const INTERSTITIAL_FREQUENCY = 3;  // show ad every N presses
```

Change `3` to any number. `5` is friendlier; `1` shows an ad on every calculation.

---

## 3. Change the Currency Symbol

File: `src/utils/calculations.js`

Find the `formatCurrency` function and replace every `₹` with `$`, `€`, `£`, etc.

```js
return `$${(amount / 1_000_000).toFixed(2)}M`;   // US millions
```

For US/EU number formatting instead of Indian (L/Cr), replace the function body with:

```js
export function formatCurrency(amount) {
  if (isNaN(amount) || !isFinite(amount)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', maximumFractionDigits: 0,
  }).format(amount);
}
```

---

## 4. Change Colors / Theme

File: `src/utils/theme.js`

All colors are in one object. Key values:

| Key | Role | Default |
|-----|------|---------|
| `bg` | App background | `#0A1628` (deep navy) |
| `card` | Input card background | `#132042` |
| `accent` | Gold highlight, active state | `#F0B429` |
| `positive` | Gains / wealth (green) | `#00C896` |
| `warning` | Interest cost (orange) | `#FF7043` |
| `text` | Primary text | `#FFFFFF` |
| `textMuted` | Labels, placeholders | `#7B90B8` |

For a light theme, swap `bg` to `#F4F6FB`, `card` to `#FFFFFF`, `text` to `#0A1628`.

---

## 5. Add a New Calculator Screen

### Step 1 — Add the math to `src/utils/calculations.js`
```js
export function calcNewThing(input1, input2) {
  return { result: input1 * input2 };
}
```

### Step 2 — Create `src/screens/NewScreen.js`
Copy `EMIScreen.js` as a template. Replace the inputs and the `handleCalculate` body.

### Step 3 — Register in `src/navigation/TabNavigator.js`
```js
import NewScreen from '../screens/NewScreen';

const TAB_CONFIG = [
  // ...existing tabs
  { name: 'New', component: NewScreen, icon: 'star', label: 'New' },
];
```

The icon must be a valid [Ionicons](https://ionic.io/ionicons) name.

---

## 6. Change the App Name & Branding

| What | Where |
|------|-------|
| Store name | `app.json` → `"name"` |
| In-app header ("FinCalc Pro") | Search `appName` in each screen file → change the `<Text>` value |
| Splash background color | `app.json` → `"splash.backgroundColor"` |
| Icon files | Replace `assets/icon.png` (1024×1024) and `assets/adaptive-icon.png` (Android) |

---

## 7. Build & Publish

### Development build (to test on a real device with AdMob)
```bash
eas build --profile development --platform all
```

### Production build (for store submission)
```bash
eas build --profile production --platform all
```

### Submit to stores
```bash
eas submit --platform ios
eas submit --platform android
```

---

## 8. File Map (Quick Reference)

```
App.js                         Root: AdMob init, NavigationContainer, BannerAd
app.json                       Expo config, AdMob App IDs, bundle IDs

src/utils/theme.js             All colors and spacing — change look/feel here
src/utils/calculations.js      All financial math + formatCurrency
src/utils/adConfig.js          Ad unit IDs + interstitial frequency

src/hooks/useInterstitialAd.js Ad lifecycle (load → show → reload)
src/context/AdContext.js       Shares triggerAd() across all screens

src/navigation/TabNavigator.js Tab bar config, icons, screen list

src/screens/EMIScreen.js       EMI & Mortgage Calculator
src/screens/SIPScreen.js       SIP & Investment Calculator
src/screens/CompoundScreen.js  Compound Interest & ROI Calculator

src/components/InputField.js   Reusable text input with label + affix
src/components/ResultCard.js   Reusable output row
src/components/SegmentedControl.js  Toggle buttons (Years/Months, frequency)
src/components/BannerAdComponent.js Banner ad wrapper
```
