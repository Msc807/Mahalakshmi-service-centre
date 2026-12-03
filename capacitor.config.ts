import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.mahalakshmi.servicecentre',
  appName: 'MSC Service',
  webDir: '.',
  bundledWebRuntime: false,
  android: {
    allowMixedContent: false
  }
};

export default config;
