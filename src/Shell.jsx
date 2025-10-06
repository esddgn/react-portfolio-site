import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./components/Navbar";
import LiquidBackground from "./components/LiquidBackground";
import ParticlesBackground from "./components/ParticlesBackground";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import ScrollHashManager from "./components/ScrollHashManager";

export default function Shell() {
  return (
    <div className="min-h-screen font-display relative overflow-hidden text-white">
      {/* Backdrops tek sefer mount */}
      <LiquidBackground />
      <ParticlesBackground />

      <ScrollProgress />
      <Navbar />

      <main id="main" className="relative z-10">
        <Outlet />
      </main>

      {/* Hash scroll yönetimi */}
      <ScrollHashManager />

      <BackToTop />
    </div>
  );
}
