import React from "react";

/**
 * Katmanlar:
 * - .bg-gradient-moving  : mor-siyah akışkan arka plan
 * - .bg-vignette::before : kenarlardan yumuşak kararma
 * - .bg-noise-stars      : hafif grain + yıldız titreşimi
 * - .blobs/.blob         : yavaş hareket eden gooey blob'lar
 * - .bg-mist             : çok hafif sis vuruşları
 */
export default function LiquidBackground() {
  return (
    <>
      <div className="bg-gradient-moving bg-vignette" />
      <div className="bg-noise-stars" />

      <div className="blobs">
        <div className="blob" style={{ top: "12%", left: "10%" }} />
        <div className="blob blob--2" style={{ bottom: "8%", left: "45%" }} />
        <div className="blob blob--3" style={{ top: "18%", right: "8%" }} />
      </div>

      <div className="bg-mist" />
    </>
  );
}
