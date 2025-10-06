import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import Reveal from "../components/Reveal";
import TiltCard from "../components/TiltCard";
import SmartImage from "../components/SmartImage";

const allTags = ["Tümü", ...Array.from(new Set(projects.map(p => p.tag.split("•")[0].trim())))];

export default function Projects() {
  const [active, setActive] = useState("Tümü");

  const filtered = useMemo(() => {
    if (active === "Tümü") return projects;
    return projects.filter(p => p.tag.toLowerCase().includes(active.toLowerCase()));
  }, [active]);

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-4">
        <Reveal><h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">Projeler</h2></Reveal>

        {/* Filter pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {allTags.map(tag => {
            const isActive = tag === active;
            return (
              <button key={tag} onClick={() => setActive(tag)}
                className={[
                  "px-3 py-1.5 rounded-full border text-sm transition",
                  isActive ? "border-purpleGlow/60 bg-purpleGlow/10 text-purpleGlow"
                           : "border-white/10 hover:bg-white/5"
                ].join(" ")}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <TiltCard max={10} className="group">
                  <div className="rounded-3xl overflow-hidden border border-white/10 bg-white/[.03] backdrop-blur-sm shadow-soft relative transition duration-300 group-hover:shadow-[0_0_25px_rgba(168,85,247,0.45)] group-hover:border-purpleGlow/40">
                    <Link to={`/project/${p.slug}`} className="block">
                      <SmartImage
                        src={p.cover || "/images/placeholder-800x400.png"}
                        alt={p.title}
                        className="h-44 border-b border-white/10 group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="p-5">
                        <div className="inline-block text-xs px-2 py-1 rounded-md bg-purpleGlow/10 text-purpleGlow border border-purpleGlow/20">
                          {p.tag}
                        </div>
                        <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
                        <p className="mt-2 text-white/70 line-clamp-2">{p.summary}</p>
                        <div className="mt-4 text-purpleGlow font-medium group-hover:translate-x-1 transition">Detayları gör →</div>
                      </div>
                    </Link>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
