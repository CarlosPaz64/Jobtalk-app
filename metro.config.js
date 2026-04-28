const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro-config');

const config = getDefaultConfig(__dirname);

// Forzamos la exportación estilo CommonJS
const finalConfig = withNativeWind(config, { input: './global.css' });

module.exports = finalConfig;