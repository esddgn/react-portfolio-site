import React, { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, MessageSquare } from "lucide-react";

const FORM_ID = "mevcut-degil"; // 🔁 Formspree form id'niz ile değiştirin

export default function Contact() {
  const [state, setState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | ok | err

  async function onSubmit(e) {
    e.preventDefault();
    if (!state.name || !state.email || !state.message) {
      setStatus("err"); return;
    }
    setStatus("sending");

    try {
      if (FORM_ID === "mevcut-degil") {
        console.log("CONTACT DEMO:", state);
        await new Promise(r => setTimeout(r, 800));
        setStatus("ok");
      } else {
        const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(state),
        });
        if (res.ok) setStatus("ok"); else throw new Error("send-failed");
      }
      setState({ name: "", email: "", message: "" });
    } catch {
      setStatus("err");
    } finally {
      setTimeout(() => setStatus("idle"), 5000); // 5 sn görünür
    }
  }

  return (
    <section id="contact" className="py-20">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold">İletişim</h2>

        <motion.form
          onSubmit={onSubmit}
          className="mt-8 grid md:grid-cols-2 gap-4 p-6 rounded-3xl border border-white/10 bg-white/[.03] backdrop-blur"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
            <input
              type="text" placeholder="Adınız" value={state.name}
              onChange={e => setState(s => ({ ...s, name: e.target.value }))}
              className="w-full pl-10 pr-3 py-3 rounded-xl bg-black/30 border border-white/10 focus:outline-none focus:border-purpleGlow/60"
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
            <input
              type="email" placeholder="E-posta" value={state.email}
              onChange={e => setState(s => ({ ...s, email: e.target.value }))}
              className="w-full pl-10 pr-3 py-3 rounded-xl bg-black/30 border border-white/10 focus:outline-none focus:border-purpleGlow/60"
            />
          </div>

          <div className="relative md:col-span-2">
            <MessageSquare className="absolute left-3 top-4 text-white/40" size={18} />
            <textarea
              rows="5" placeholder="Mesajınız" value={state.message}
              onChange={e => setState(s => ({ ...s, message: e.target.value }))}
              className="w-full pl-10 pr-3 py-3 rounded-xl bg-black/30 border border-white/10 focus:outline-none focus:border-purpleGlow/60"
            />
          </div>

          <div className="md:col-span-2 flex items-center gap-3">
            <button
              disabled={status === "sending"}
              className="px-5 py-2 rounded-xl bg-purpleGlow/90 hover:bg-purpleGlow transition disabled:opacity-60"
            >
              {status === "sending" ? "Gönderiliyor…" : "Gönder"}
            </button>
            {status === "ok" && (
              <span className="text-green-400">Mesajın alındı. Teşekkürler! ✅</span>
            )}
            {status === "err" && (
              <span className="text-red-300">Hata oluştu. Zorunlu alanları kontrol et. ❌</span>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
