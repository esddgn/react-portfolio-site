import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Hash (#projects, #blog, #contact) değiştiğinde
 * veya detaydan anasayfaya hash ile dönüldüğünde
 * DOM hazır olana kadar bekler ve doğru pozisyona kaydırır.
 */
export default function ScrollHashManager() {
  const location = useLocation();

  useEffect(() => {
    const { hash, pathname } = location;

    // Detay sayfalarında herhangi bir hash davranışı yapma.
    if (pathname !== "/") return;

    // Scroll helper
    const scrollToHash = () => {
      const id = hash || "#hero";
      const el = document.querySelector(id);
      if (!el) return false;

      const offset = 70;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
      return true;
    };

    // İlk paint + layout sonrası iki frame bekle
    let raf1 = requestAnimationFrame(() => {
      let raf2 = requestAnimationFrame(() => {
        if (!hash) {
          // Hash yoksa en üste
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          // Hash varsa eleman mount olana kadar az daha bekle
          const start = performance.now();
          const tryUntil = () => {
            const ok = scrollToHash();
            const elapsed = performance.now() - start;
            if (!ok && elapsed < 1000) {
              requestAnimationFrame(tryUntil);
            }
          };
          tryUntil();
        }
      });
      return () => cancelAnimationFrame(raf2);
    });

    return () => cancelAnimationFrame(raf1);
  }, [location.pathname, location.hash]);

  return null;
}
