import React, { useMemo } from "react";

/** Markdown metninden h2/h3 başlıklarını çıkarır ve anchor linkleri oluşturur. */
export default function Toc({ markdown = "" }) {
  const items = useMemo(() => {
    const lines = markdown.split("\n");
    const out = [];
    for (const l of lines) {
      const m = /^(##+)\s+(.*)/.exec(l.trim()); // ## / ### ...
      if (!m) continue;
      const level = m[1].length; // 2 => h2, 3 => h3
      const text = m[2].replace(/[#*`~_]/g, "").trim();
      const id = text
        .toLowerCase()
        .replace(/[^\w\- ]+/g, "")
        .replace(/\s+/g, "-");
      if (level <= 3 && text) out.push({ level, text, id });
    }
    return out;
  }, [markdown]);

  if (!items.length) return null;

  return (
    <nav className="sticky top-24 hidden lg:block ml-10 w-64">
      <div className="rounded-2xl border border-white/10 bg-white/[.03] backdrop-blur p-4">
        <div className="text-sm font-semibold mb-2">İçindekiler</div>
        <ul className="space-y-1 text-sm">
          {items.map((it) => (
            <li key={it.id} className={it.level === 3 ? "pl-4" : ""}>
              <a
                href={`#${it.id}`}
                className="text-white/80 hover:text-white"
              >
                {it.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
