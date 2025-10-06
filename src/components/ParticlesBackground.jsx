import React, { useEffect, useRef } from "react";

/**
 * Esad Doğan • ParticlesBackground (pro sürüm)
 * - Mor tonda parçacıklar
 * - Yakın parçacıklar arasında bağlantı çizgileri
 * - Hafif parallax (fare/scroll)
 * - Glow ve "lighter" blend ile neon hissi
 * - DPR ölçekleme, görünürlük/resize optimizasyonu
 * - prefers-reduced-motion desteği
 */
export default function ParticlesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });

    // ---- Konfigürasyon ----
    const CFG = {
      count: 90,                 // parçacık sayısı
      speed: 0.35,               // temel hız
      lineMaxDist: 140,          // bağ çizgisi için maksimum mesafe (px)
      particleColor: "rgba(168,85,247,0.9)",   // purple-500
      lineColorBase: [139, 92, 246],           // purple-400 (rgb)
      glow: 12,                  // gölge/ışık
      bgAlpha: 0,                // arka planı şeffaf bırak (0) — index.css gradienti görünsün
      parallax: 0.04,            // mouse/sayfa kaydırma etkisi
      wander: 0.2,               // yumuşak rastgele salınım
    };

    let width = 0, height = 0, dpr = 1;
    let raf = null;
    let running = true;

    // Parallax kaynağı (fare + scroll)
    const mouse = { x: 0, y: 0, has: false };

    const particles = [];

    function rand(min, max) {
      return Math.random() * (max - min) + min;
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      // Tuvali pürüzsüz ölçekle
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    // Başlat
    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Parçacıkları kur
    const COUNT = prefersReduced ? Math.ceil(CFG.count * 0.35) : CFG.count;
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: rand(1, 2.4),
        vx: (Math.random() - 0.5) * CFG.speed,
        vy: (Math.random() - 0.5) * CFG.speed,
        wob: Math.random() * Math.PI * 2, // salınım fazı
      });
    }

    // Görünürlük optimizasyonu
    const onVis = () => {
      running = !document.hidden;
      if (running && !raf) loop();
    };
    document.addEventListener("visibilitychange", onVis);

    // Parallax girişleri
    const onMouse = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.has = true;
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("touchmove", (e) => {
      const t = e.touches?.[0];
      if (t) onMouse(t);
    }, { passive: true });

    // Çizim döngüsü
    function loop() {
      if (!running) {
        raf = null;
        return;
      }
      raf = requestAnimationFrame(loop);

      // Arka planı sil — şeffaf bırakıyoruz ki index.css’teki gradient görünsün
      ctx.clearRect(0, 0, width, height);

      // Lighter blend ile neon hissi
      ctx.globalCompositeOperation = "lighter";

      // Parçacıkları çiz & konum güncelle
      ctx.shadowBlur = CFG.glow;
      ctx.shadowColor = CFG.particleColor;
      ctx.fillStyle = CFG.particleColor;

      const mx = mouse.has ? (mouse.x - width / 2) * CFG.parallax : 0;
      const my = mouse.has ? (mouse.y - height / 2) * CFG.parallax : 0;

      for (const p of particles) {
        // Wobble (yumuşak salınım)
        p.wob += CFG.wander * 0.02;
        const wobX = Math.cos(p.wob) * CFG.wander;
        const wobY = Math.sin(p.wob) * CFG.wander;

        p.x += p.vx + wobX + mx * 0.0005;
        p.y += p.vy + wobY + my * 0.0005;

        // Kenarlardan yumuşak sekme
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bağlantı çizgileri
      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < CFG.lineMaxDist) {
            const t = 1 - dist / CFG.lineMaxDist; // yakınsa daha opak
            const [r, g, bl] = CFG.lineColorBase;
            ctx.strokeStyle = `rgba(${r},${g},${bl},${(0.35 + t * 0.35).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    if (!prefersReduced) {
      loop();
    } else {
      // Reduce motion: tek kare çiz
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = CFG.particleColor;
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Cleanup
    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("touchmove", onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-10 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
