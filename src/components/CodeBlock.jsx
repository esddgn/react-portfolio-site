import React, { useState } from "react";

export default function CodeBlock({ inline, className = "", children, ...props }) {
  const [copied, setCopied] = useState(false);

  if (inline) {
    return (
      <code className="px-1.5 py-0.5 rounded bg-white/10 border border-white/10">{children}</code>
    );
  }

  const code = String(children).replace(/\n$/, "");
  const lang = (className || "").replace("language-", "") || "";

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {}
  }

  return (
    <div className="relative group">
      <pre className={`overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 ${className}`}>
        <code {...props} className={className}>{code}</code>
      </pre>
      <button
        type="button"
        onClick={copy}
        className="absolute top-2 right-2 text-xs px-2 py-1 rounded-lg bg-white/10 border border-white/15 hover:bg-white/20 transition opacity-0 group-hover:opacity-100"
        aria-label="Kodu kopyala"
        title="Kodu kopyala"
      >
        {copied ? "Kopyalandı ✓" : "Kopyala"}
      </button>
      {lang && <span className="absolute bottom-2 right-2 text-[10px] px-1.5 py-0.5 rounded bg-white/10 border border-white/10">{lang}</span>}
    </div>
  );
}
