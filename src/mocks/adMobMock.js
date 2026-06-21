// Stub used during Expo Go / web preview so the app runs without native AdMob.
// Replaced by the real package in production EAS builds.

const BannerAd = () => null;

const BannerAdSize = {
  ANCHORED_ADAPTIVE_BANNER: 'ANCHORED_ADAPTIVE_BANNER',
};

const InterstitialAd = {
  createForAdRequest: () => ({
    addAdEventListener: () => () => {},
    load: () => {},
    show: () => {},
  }),
};

const AdEventType = {
  LOADED: 'loaded',
  CLOSED: 'closed',
  ERROR: 'error',
};

const mobileAds = () => ({
  initialize: () => Promise.resolve([]),
});

export { BannerAd, BannerAdSize, InterstitialAd, AdEventType };
export default mobileAds;
