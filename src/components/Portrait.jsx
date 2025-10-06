import React, { useRef } from "react";

/**
 * Hero portre kutusu — 3D parallax + neon border
 */
export default function Portrait({ src, alt = "Portrait" }) {
  const ref = useRef(null);

  function onMove(e) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (py - 0.5) * -10;
    const ry = (px - 0.5) * 10;
    el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
  }
  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)";
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative w-64 h-64 rounded-3xl overflow-hidden group transition-transform duration-200"
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-purple-500/40 via-fuchsia-500/30 to-transparent opacity-70 blur-xl group-hover:opacity-100 transition" />
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover rounded-3xl relative z-10" />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-white/70 text-lg relative z-10">
          Portrait 512x512
        </div>
      )}
      <div className="absolute inset-0 rounded-3xl ring-2 ring-purpleGlow/50 group-hover:ring-purpleGlow transition" />
    </div>
  );
}
