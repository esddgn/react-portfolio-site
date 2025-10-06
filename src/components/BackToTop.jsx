import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <button
      onClick={goTop}
      aria-label="Başa dön"
      className={[
        "fixed right-5 bottom-5 z-50 rounded-full border border-white/15",
        "bg-white/[.06] backdrop-blur p-3 shadow-soft transition",
        show ? "opacity-100 translate-y-0" : "opacity-0 pointer-events-none translate-y-2",
        "hover:bg-white/[.12] focus:outline-none"
      ].join(" ")}
    >
      <ArrowUp size={18} />
    </button>
  );
}
