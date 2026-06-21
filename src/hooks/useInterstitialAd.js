import { useEffect, useRef, useCallback } from 'react';
import { InterstitialAd, AdEventType } from 'react-native-google-mobile-ads';
import { AD_UNIT_IDS, INTERSTITIAL_FREQUENCY } from '../utils/adConfig';

export default function useInterstitialAd() {
  const adRef = useRef(null);
  const isLoaded = useRef(false);
  const calcCount = useRef(0);

  const loadNewAd = () => {
    const ad = InterstitialAd.createForAdRequest(AD_UNIT_IDS.interstitial, {
      requestNonPersonalizedAdsOnly: false,
    });

    const unsubLoad = ad.addAdEventListener(AdEventType.LOADED, () => {
      isLoaded.current = true;
    });

    const unsubClose = ad.addAdEventListener(AdEventType.CLOSED, () => {
      isLoaded.current = false;
      loadNewAd(); // Pre-load the next one silently
    });

    const unsubError = ad.addAdEventListener(AdEventType.ERROR, () => {
      isLoaded.current = false;
    });

    ad.load();
    adRef.current = { ad, cleanup: () => { unsubLoad(); unsubClose(); unsubError(); } };
  };

  useEffect(() => {
    loadNewAd();
    return () => adRef.current?.cleanup();
  }, []);

  const triggerAd = useCallback(() => {
    calcCount.current += 1;
    if (calcCount.current % INTERSTITIAL_FREQUENCY === 0 && isLoaded.current) {
      adRef.current?.ad.show();
    }
  }, []);

  return { triggerAd };
}
