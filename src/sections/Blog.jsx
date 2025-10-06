import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import posts from "../posts/posts-index";
import useDebounce from "../hooks/useDebounce";

function readingTime(markdown = "") {
  const words = markdown.replace(/`{3}[\s\S]*?`{3}/g, "").split(/\s+/).filter(Boolean).length;
  const min = Math.max(1, Math.round(words / 200)); 
  return `${min} dk okuma`;
}

export default function Blog() {
  const [q, setQ] = useState("");
  const qd = useDebounce(q, 250);

  const list = useMemo(() => {
    if (!qd) return posts;
    const needle = qd.toLowerCase();
    return posts.filter((p) =>
      p.title.toLowerCase().includes(needle) ||
      (p.markdown || "").toLowerCase().includes(needle)
    );
  }, [qd]);

  return (
    <section id="blog" className="py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-4">
        <Reveal>
          <div className="flex items-end justify-between gap-4 flex-wrap">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Yazılar</h2>
            <div className="w-full md:w-72">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Blogda ara..."
                className="w-full px-4 py-2 rounded-xl bg-black/30 border border-white/10 focus:outline-none focus:border-purpleGlow/60"
              />
            </div>
          </div>
        </Reveal>

        <div className="mt-3 text-sm text-white/60">
          {qd ? (
            <>
              <span className="font-medium text-white">{list.length}</span> sonuç • “{qd}”
            </>
          ) : (
            <>{posts.length} yazı</>
          )}
        </div>

        {list.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/[.03] p-6">
            Aradığın ifade ile eşleşen bir yazı bulunamadı.
          </div>
        ) : (
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            {list.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <Link
                  to={`/blog/${p.slug}`}
                  className="block rounded-3xl overflow-hidden border border-white/10 bg-white/[.03] backdrop-blur-sm shadow-soft hover:-translate-y-1 transition"
                >
                  <img
                    src={p.cover || "/images/placeholder-800x400.png"}
                    alt={p.title}
                    className="h-40 w-full object-cover border-b border-white/10"
                  />
                  <div className="p-5">
                    <div className="flex items-center justify-between text-xs text-white/60">
                      <span>{p.date}</span>
                      <span>{readingTime(p.markdown)}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-semibold">{p.title}</h3>
                    <p className="mt-2 text-white/70 line-clamp-3">
                      {(p.markdown || "").replace(/[#>*`_]/g, "").slice(0, 180)}…
                    </p>
                    <div className="mt-4 text-purpleGlow font-medium">Devamını oku →</div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
