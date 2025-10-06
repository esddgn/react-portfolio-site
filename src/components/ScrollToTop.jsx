import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Her route değişiminde tepeye sarar.
 * "instant" davranışı ilk paint'te boş ekranı önler.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Eğer hash varsa (örn. /#projects), ilgili bölüme kaydır
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top, behavior: "instant" });
        return;
      }
    }
    // aksi halde en tepeye
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
