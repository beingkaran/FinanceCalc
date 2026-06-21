import React, { useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import mobileAds from 'react-native-google-mobile-ads';
import TabNavigator from './src/navigation/TabNavigator';
import BannerAdComponent from './src/components/BannerAdComponent';
import useInterstitialAd from './src/hooks/useInterstitialAd';
import { AdProvider } from './src/context/AdContext';
import { COLORS } from './src/utils/theme';

const NAV_THEME = {
  dark: true,
  colors: {
    background: COLORS.bg,
    card: COLORS.tabBar,
    text: COLORS.text,
    border: COLORS.tabBorder,
    notification: COLORS.accent,
    primary: COLORS.accent,
  },
};

export default function App() {
  const { triggerAd } = useInterstitialAd();

  useEffect(() => {
    mobileAds().initialize();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
      <AdProvider value={triggerAd}>
        <View style={styles.root}>
          <NavigationContainer theme={NAV_THEME}>
            <TabNavigator />
          </NavigationContainer>
          <BannerAdComponent />
        </View>
      </AdProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
});
