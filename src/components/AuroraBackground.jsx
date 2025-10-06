// src/components/AuroraBackground.jsx
import React from "react";

/**
 * Sabit (fixed) mor/siyah aurora + yıldızlar + hafif vignette.
 * Tüm sayfalarda aynı görünür, içerikten bağımsızdır.
 */
export default function AuroraBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Blur'lu aurora lekeleri */}
      <div className="absolute -top-40 -left-20 w-[60vw] h-[60vw] aurora-blob bg-aurora-1" />
      <div className="absolute -top-52 right-[-20vw] w-[55vw] h-[55vw] aurora-blob bg-aurora-2 delay-[600ms]" />
      <div className="absolute bottom-[-25vw] left-[15vw] w-[45vw] h-[45vw] aurora-blob bg-aurora-3 delay-[1200ms]" />

      {/* İnce yıldız taneleri */}
      <div className="absolute inset-0 bg-stars opacity-30" />

      {/* Vignette (kenarlarda kararma) */}
      <div className="absolute inset-0 bg-vignette" />
    </div>
  );
}
