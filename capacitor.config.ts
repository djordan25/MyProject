/// <reference types="@capacitor/local-notifications" />
/// <reference types="@capacitor/splash-screen" />
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // The app's permanent identity in both stores. It cannot change once a version has been submitted.
  appId: 'com.apologeticstrainer.app',
  appName: 'Apologetics Trainer',
  webDir: 'dist-app',
  plugins: {
    SplashScreen: { launchAutoHide: true, launchShowDuration: 10000 }, // hidden sooner, as soon as the first screen is drawn
    SystemBars: { insetsHandling: 'native', initialViewportFitValueHint: 'cover' },
    LocalNotifications: { smallIcon: 'ic_stat_reminder', iconColor: '#c74c3d', presentationOptions: ['banner', 'list', 'sound'] },
  },
};

export default config;
