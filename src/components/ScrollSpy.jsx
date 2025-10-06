import { useEffect } from "react";

/**
 * URL’deki #hash’i, görünürdeki bölüme göre günceller.
 * Navbar aktif durumunu otomatik tetikler.
 */
export default function ScrollSpy({ ids = [] }) {
  useEffect(() => {
    const sections = ids
      .map((id) => document.querySelector(id))
      .filter(Boolean);

    if (!sections.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        // En çok görünürde olanı seç
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          const hash = `#${visible.target.id}`;
          const url = `${location.pathname}${hash}`;
          // URL hash’ini yenile (scroll yapmadan)
          history.replaceState(null, "", url);
          // bazı router sürümlerinde hashchange gerekebilir:
          window.dispatchEvent(new HashChangeEvent("hashchange"));
        }
      },
      { threshold: [0.35, 0.5, 0.65] }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [ids]);

  return null;
}
