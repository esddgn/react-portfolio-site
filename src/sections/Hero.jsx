import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import SmartImage from "../components/SmartImage";

const container = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.6, ease: "easeOut" },
  }),
};

export default function Hero() {
  return (
    <section className="relative isolate">
      {/* Arka planı okunur kılmak için gradient overlay */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-black/50 via-[#0b0b12]/40 to-[#0b0b12]/70" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="grid md:grid-cols-[1.1fr,0.9fr] gap-10 items-center">
          {/* Sol metin tarafı */}
          <div>
            {/* Küçük rozet satırı */}
            <motion.div
              custom={0}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={container}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[.06] px-3 py-1 text-xs text-white/70 backdrop-blur"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-purpleGlow" />
              React • Python • .NET
            </motion.div>

            <motion.h1
              custom={1}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={container}
              className="mt-4 text-4xl md:text-5xl font-extrabold leading-tight tracking-tight"
            >
              Ürün kalitesinde <span className="text-purpleGlow">web</span> &
              <br className="hidden md:block" />
              <span className="text-white/90"> entegrasyon</span> çözümleri
            </motion.h1>

            <motion.p
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={container}
              className="mt-4 text-white/70 max-w-[52ch]"
            >
              ERP entegrasyonları, OCR ile veri çıkarımı ve modern arayüzler.
              Performanslı, ölçeklenebilir ve şık uygulamalar geliştiriyorum.
            </motion.p>

            {/* CTA butonları */}
            <motion.div
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={container}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.querySelector("#projects");
                  if (el) {
                    const offset = 70;
                    const top = el.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: "smooth" });
                  }
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-purpleGlow text-black px-5 py-3 font-medium hover:opacity-90 transition"
              >
                Projeleri gör <ArrowRight size={18} />
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.querySelector("#contact");
                  if (el) {
                    const offset = 70;
                    const top = el.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top, behavior: "smooth" });
                  }
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[.04] px-5 py-3 font-medium hover:bg-white/[.08] transition"
              >
                İletişime geç <Mail size={18} />
              </a>

              {/* CV butonu – şimdilik placeholder */}
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[.04] px-5 py-3 font-medium hover:bg-white/[.08] transition"
              >
                CV (PDF) <Download size={18} />
              </a>
            </motion.div>

            {/* Küçük istatistikler / sosyal kanıt */}
            <motion.ul
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={container}
              className="mt-8 grid grid-cols-3 gap-3 max-w-md text-sm"
            >
              <li className="rounded-xl border border-white/10 bg-white/[.03] px-4 py-3">
                <div className="text-2xl font-bold">+10</div>
                <div className="text-white/60">Proje</div>
              </li>
              <li className="rounded-xl border border-white/10 bg-white/[.03] px-4 py-3">
                <div className="text-2xl font-bold">+5</div>
                <div className="text-white/60">Yıl deneyim</div>
              </li>
              <li className="rounded-xl border border-white/10 bg-white/[.03] px-4 py-3">
                <div className="text-2xl font-bold">+3</div>
                <div className="text-white/60">Teknoloji</div>
              </li>
            </motion.ul>
          </div>

          {/* Sağ görsel/Avatar alanı */}
          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={container}
            className="relative"
          >
            {/* Avatar: görselin yoksa placeholder blok çıkar */}
            <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/[.03] backdrop-blur-sm shadow-soft">
              {/* Buraya ileride gerçek fotoğrafını ekleyebilirsin: /images/avatar-800x800.jpg */}
              {/* SmartImage varsa kullanıyoruz; yoksa placeholder gösteririz */}
              <SmartImage
                src={"/images/avatar-800x800.jpg"}
                alt="Esad Doğan"
                className="h-[320px] md:h-[380px]"
              />
            </div>

            {/* Kenarda küçük rozet */}
            <div className="absolute -right-2 -bottom-2 md:-right-4 md:-bottom-4 rounded-xl border border-white/15 bg-white/[.06] backdrop-blur px-3 py-2 text-xs">
              Yeni yazı: <span className="text-purpleGlow">Cloudflare Tunnel</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
