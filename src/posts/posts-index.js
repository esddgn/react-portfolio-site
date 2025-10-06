// src/posts/posts-index.js
import cloudflareMd from "./cloudflare-tunnel-ev-sunucu.md?raw";
import ocrMd from "./ocr-efatura-veri-cikarimi.md?raw";
import crmMd from "./dotnet-crm-ef-core.md?raw";

export default [
  {
    slug: "cloudflare-tunnel-ev-sunucu",
    title: "Cloudflare Tunnel ile Evde Sunucu",
    date: "2025-09-24",
    markdown: cloudflareMd,
  },
  {
    slug: "ocr-efatura-veri-cikarimi",
    title: "OCR ile E-Fatura Veri Çıkarımı",
    date: "2025-07-29",
    markdown: ocrMd,
  },
  {
    slug: "dotnet-crm-ef-core",
    title: ".NET CRM • EF Core",
    date: "2025-09-10",
    markdown: crmMd,
  },
];
