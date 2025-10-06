import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-10 border-t border-white/10 bg-black/30 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
        <div>© {new Date().getFullYear()} Esad Doğan. Tüm hakları saklıdır.</div>

        <div className="flex items-center gap-3">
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
            href="https://linkedin.com/in/placeholder"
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
    </footer>
  );
}
