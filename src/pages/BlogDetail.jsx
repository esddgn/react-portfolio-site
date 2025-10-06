import React from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeHighlight from "rehype-highlight";
import posts from "../posts/posts-index";

export default function BlogDetail() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-center">
        <div>
          <h1 className="text-3xl font-bold">Yazı bulunamadı</h1>
          <Link to="/" className="mt-6 inline-block text-purpleGlow underline">
            ← Ana sayfaya dön
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 pb-24">
      <div className="pt-28" />
      <div className="text-sm text-white/70">{post.date}</div>
      <h1 className="mt-2 text-4xl font-extrabold">{post.title}</h1>

      <article className="prose prose-invert max-w-none mt-8 prose-pre:bg-[#0f1115] prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl prose-pre:p-4">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw, rehypeHighlight]}
        >
          {post.markdown || ""}
        </ReactMarkdown>
      </article>

      <Link to="/" className="mt-10 inline-block text-purpleGlow underline">
        ← Geri dön
      </Link>
    </div>
  );
}
