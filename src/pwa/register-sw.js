import { registerSW } from "virtual:pwa-register";

export function setupPWA(setNeedRefresh) {
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      setNeedRefresh(true);
    },
    onOfflineReady() {
      // İstersen offline hazır bildirimini burada gösterebilirsin
    },
  });

  return () => updateSW(true); // sayfayı yenilemek için
}
