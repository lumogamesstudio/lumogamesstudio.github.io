// Reklam ayarları — tüm reklam kimlikleri yalnızca bu dosyada.
// (scripts/configure-native.mjs uygulama kimliklerini de buradan okur.)
// -----------------------------------------------------------------------------
// testing: true  → Google'ın test reklamları gösterilir (geliştirme için).
// testing: false → gerçek reklamlar. Kendi reklamlarına ASLA tıklama:
//                  AdMob hesabın kapatılabilir.
// -----------------------------------------------------------------------------
window.RK_ADS = {
  android: {
    testing: false,
    appId: 'ca-app-pub-7999065069856850~7390796937',
    rewarded: 'ca-app-pub-7999065069856850/5523051617',
    interstitial: 'ca-app-pub-7999065069856850/3196271170',
  },
  ios: {
    testing: true, // ⚠ TestFlight denemesi için: App Store'a göndermeden önce false yapılacak
    appId: 'ca-app-pub-7999065069856850~6007809334',
    rewarded: 'ca-app-pub-7999065069856850/7980859841',
    interstitial: 'ca-app-pub-7999065069856850/9130289989',
  },
};
