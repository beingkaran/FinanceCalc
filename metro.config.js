const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Swap react-native-google-mobile-ads for a stub during Expo Go / web preview.
// Remove this block when you switch to an EAS development build.
config.resolver.extraNodeModules = {
  'react-native-google-mobile-ads': path.resolve(
    __dirname,
    './src/mocks/adMobMock.js'
  ),
};

module.exports = config;
