import React, { useState } from "react";

export default function SmartImage({ src, alt, className = "", imgClassName = "", sizes = "100vw" }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        className={[
          "w-full h-full object-cover transition",
          loaded ? "blur-0 scale-100 opacity-100" : "blur-md scale-[1.03] opacity-80",
          imgClassName
        ].join(" ")}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/20" />
    </div>
  );
}
