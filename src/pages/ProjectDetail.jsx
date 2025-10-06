import React from "react";
import { useParams, Link } from "react-router-dom";
import SmartImage from "../components/SmartImage";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-center">
        <div>
          <h1 className="text-3xl font-bold">Proje bulunamadı</h1>
          <Link to="/" className="mt-6 inline-block text-purpleGlow underline">
            ← Ana sayfaya dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 pb-24">
      <div className="pt-28" />
      <SmartImage
        src={project.cover}
        alt={project.title}
        className="h-[360px] border border-white/10 shadow-soft"
      />

      <h1 className="mt-8 text-4xl font-extrabold">{project.title}</h1>
      <div className="mt-2 text-sm text-white/70">{project.tag}</div>

      <article className="prose-invert prose-lg mt-8 max-w-none">
        {(project.html || project.summary || "").split("\n").map((line, i) => (
          <p key={i} className="text-white/80 leading-relaxed">
            {line}
          </p>
        ))}
      </article>

      <Link to="/" className="mt-10 inline-block text-purpleGlow underline">
        ← Geri dön
      </Link>
    </div>
  );
}
