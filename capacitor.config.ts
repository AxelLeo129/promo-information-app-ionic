import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "famosa.app",
  appName: "Famosa",
  webDir: "dist",
  server: {
    androidScheme: "https",
  },
  /*
    Permiso iOS, agregar en info.plist
    <key>NSLocationWhenInUseUsageDescription</key>
<string>We need your location to show your position on the map and provide relevant information.</string>
  */
  plugins: {
    SplashScreen: {
      launchShowDuration: 750,
      launchAutoHide: true,
      launchFadeOutDuration: 750,
      backgroundColor: "#cb2028",
      androidSplashResourceName: "splash",
      androidScaleType: "fitXY",
      showSpinner: true,
      androidSpinnerStyle: "large",
      iosSpinnerStyle: "small",
      spinnerColor: "#999999",
      splashFullScreen: true,
      splashImmersive: true,
      layoutName: "launch_screen",
      useDialog: true,
    },
    Filesystem: {
      ios: {
        // Request photo library access if needed
        photosPermissions: true,
      },
    },
    Media: {
      androidGalleryMode: true,
    },
  },
};

export default config;
