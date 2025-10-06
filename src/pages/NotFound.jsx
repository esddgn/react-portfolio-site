import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center text-white px-6">
      <div className="max-w-xl text-center">
        <p className="text-sm tracking-widest text-white/60">HATA 404</p>
        <h1 className="mt-3 text-4xl font-extrabold">Aradığın sayfayı bulamadık</h1>
        <p className="mt-3 text-white/70">
          URL’yi kontrol et veya aşağıdaki butonla ana sayfaya dön.
        </p>
        <Link to="/" className="inline-block mt-8 px-5 py-3 rounded-xl bg-white/10 border border-white/15 hover:bg-white/15">
          Ana sayfaya dön
        </Link>
      </div>
    </div>
  );
}
