import React from "react";

export default function UpdateToast({ needRefresh, onReload, onClose }) {
  if (!needRefresh) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[70]">
      <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[.08] backdrop-blur px-4 py-3 shadow-soft">
        <span className="text-sm">Yeni sürüm hazır.</span>
        <button
          onClick={onReload}
          className="px-3 py-1.5 rounded-xl bg-purpleGlow text-black text-sm font-medium hover:opacity-90"
        >
          Yenile
        </button>
        <button
          onClick={onClose}
          className="px-2 py-1.5 rounded-xl border border-white/15 text-sm hover:bg-white/10"
        >
          Kapat
        </button>
      </div>
    </div>
  );
}
