export const posts = [
  {
    slug: "cloudflare-tunnel-ev-sunucu",
    title: "Cloudflare Tunnel ile Evde Sunucu",
    date: "2025-09-24",
    excerpt: "Windows 10 üzerinde Docker, Caddy ve Cloudflare Tunnel ile güvenli self-host mimari.",
    html: `<p>Cloudflare Tunnel ile port açmadan dış dünyaya güvenli yayın yapabilirsiniz.
           <strong>Caddy</strong> reverse proxy ve otomatik TLS ile birleşince kurulum sadeleşiyor.</p>`
  },
  {
    slug: "ocr-efatura-veri-cikarimi",
    title: "OCR ile E-Fatura Veri Çıkarımı",
    date: "2025-07-29",
    excerpt: "Google Vision/Document AI ve regex fallback ile format-bağımsız JSON çıkarmak.",
    html: `<p>Çok formatlı e-faturalardan ürün, KDV ve toplamları güvenilir biçimde çıkarmak için
           blok analizi + regex fallback kombinasyonu kullandım.</p>`
  },
  {
    slug: "dotnet-crm-ef-core",
    title: ".NET CRM • EF Core",
    date: "2025-09-10",
    excerpt: "Katmanlı mimari, DTO/AutoMapper, Repository ve minimal API notları.",
    html: `<p>Minimal API ile temiz uçlar, repository pattern ile test edilebilir veri katmanı.</p>`
  }
];
