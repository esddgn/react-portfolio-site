import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export default function Lightbox({ open, onClose, images = [], index = 0, setIndex }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
      if (e.key === "ArrowLeft") setIndex?.((i) => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setIndex?.((i) => (i + 1) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length, onClose, setIndex]);

  if (!open) return null;
  const src = images[index];

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center">
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15"
        aria-label="Kapat"
        title="Kapat"
      >
        <X size={20} />
      </button>

      {/* Prev */}
      {images.length > 1 && (
        <button
          onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
          className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15"
          aria-label="Önceki"
          title="Önceki"
        >
          <ChevronLeft size={22} />
        </button>
      )}

      {/* Image */}
      <div className="max-w-[90vw] max-height-[90vh]">
        <img
          src={src}
          alt=""
          className="max-h-[80vh] max-w-[90vw] rounded-2xl shadow-soft border border-white/10"
        />
        {images.length > 1 && (
          <div className="mt-3 text-center text-sm text-white/70">
            {index + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Next */}
      {images.length > 1 && (
        <button
          onClick={() => setIndex((i) => (i + 1) % images.length)}
          className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15"
          aria-label="Sonraki"
          title="Sonraki"
        >
          <ChevronRight size={22} />
        </button>
      )}
    </div>
  );
}
