// src/components/Navbar.jsx
import React, { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";

/* ───────── helpers ───────── */

function useActiveHash() {
  const { hash, pathname } = useLocation();
  const [active, setActive] = useState("#");
  useEffect(() => {
    // sadece ana sayfadayken hash'i aktif sekme olarak takip et
    setActive(pathname === "/" ? hash || "#" : "#");
  }, [hash, pathname]);
  return active;
}

function smoothScrollTo(id, offset = 70) {
  const el = document.querySelector(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
  return true;
}

/* ───────── component ───────── */

export default function Navbar() {
  const active = useActiveHash();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tabs = [
    { href: "#projects", label: "Projeler" },
    { href: "#blog", label: "Blog" },
    { href: "#contact", label: "İletişim" },
  ];

  const handleTabClick = (targetHash, closeMenu) => {
    closeMenu?.();

    // 1) URL hash'ini güncelle (ana sayfada da!)
    //    Aynı hash ise push etmeyelim; yine de scroll'u garanti altına almak için
    //    bir sonraki frame'de smoothScroll çağıracağız.
    if (pathname !== "/") {
      navigate({ pathname: "/", hash: targetHash });
    } else {
      if (hash !== targetHash) {
        navigate({ pathname: "/", hash: targetHash }, { replace: false });
      }
      // 2) DOM boyanmasını bekleyip kaydır
      setTimeout(() => smoothScrollTo(targetHash), 0);
    }
  };

  const NavTabs = ({ onClick }) => (
    <div className="relative flex items-center gap-2">
      {tabs.map((t) => {
        const isActive = active === t.href && pathname === "/";
        return (
          <button
            type="button"
            key={t.href}
            onClick={() => handleTabClick(t.href, onClick)}
            className={[
              "relative px-3 py-2 rounded-xl transition text-sm font-medium",
              isActive ? "text-white" : "text-white/70 hover:text-white",
            ].join(" ")}
            aria-current={isActive ? "page" : undefined}
          >
            {t.label}
            {isActive && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 -z-10 rounded-xl bg-white/10"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="fixed top-0 inset-x-0 z-50">
      <div className="h-px w-full bg-gradient-to-r from-purpleGlow/40 via-white/20 to-purpleGlow/40" />

      <nav
        className={[
          "mx-auto mt-3 max-w-6xl px-4",
          "backdrop-blur-xl rounded-2xl",
          "border border-white/10",
          "bg-white/[.03]",
          scrolled ? "shadow-soft" : "",
        ].join(" ")}
      >
        <div className="h-14 flex items-center justify-between gap-4">
          <RouterLink to="/" className="font-semibold tracking-tight text-white">
            Esad Doğan
          </RouterLink>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <NavTabs />
            <div className="flex items-center gap-2">
              <a
                href="https://github.com/placeholder"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                href="https://linkedin.com/in/muhammed-esad-doğan-a1545a388"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:placeholder@email.com"
                className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition"
                aria-label="E-posta"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Mobile trigger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-xl border border-white/10 hover:bg-white/5"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menüyü aç/kapat"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile panel */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="px-3 pb-3 pt-1 flex flex-col gap-2">
                <NavTabs onClick={() => setOpen(false)} />
                <div className="flex items-center gap-2">
                  <a
                    href="https://github.com/placeholder"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>
                  <a
                    href="www.linkedin.com/in/muhammed-esad-doğan-a1545a388"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href="mailto:placeholder@email.com"
                    className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition"
                    aria-label="E-posta"
                  >
                    <Mail size={18} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}
