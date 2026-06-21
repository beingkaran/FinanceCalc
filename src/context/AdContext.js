import { createContext, useContext } from 'react';

// Provides a single shared triggerAd() function to all screens
// so there is only ever one InterstitialAd instance in memory.
const AdContext = createContext(() => {});

export const AdProvider = AdContext.Provider;
export const useAd = () => useContext(AdContext);
