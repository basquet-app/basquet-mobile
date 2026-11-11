// Privy's WebCrypto polyfills must load before any other module, so they run ahead of Expo Router.
import "@privy-io/expo/polyfills";
import "expo-router/entry";
