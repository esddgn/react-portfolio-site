export const projects = [
  {
    slug: "efatura-ocr-mikro",
    title: "E-Fatura OCR + Mikro ERP",
    tag: "Python • MSSQL",
    cover: "/images/cover-default-1200x900.png",
    images: [
      "/images/cover-default-1200x900.png",
      "/images/cover-default-1200x900.png",
      "/images/cover-default-1200x900.png"
    ],
    summary:
      "Farklı firma şablonlarından ürün/KDV/toplam çıkarımı ve Mikro ERP'ye otomatik kayıt.",
    body: `<p>Google Vision / Document AI ile OCR, <strong>Django/FastAPI</strong> servisleri ve MSSQL entegrasyonu.</p>
           <ul>
             <li>UBL/XML ve PDF desteği</li>
             <li>KDV, tutar ve ETTN çıkarımı</li>
             <li>Mikro ERP tablolarına insert</li>
           </ul>`
  },
  {
    slug: "react-portfolio",
    title: "React Portfolio",
    tag: "React • Tailwind • Motion",
    cover: "/images/cover-default-1200x900.png",
    images: [
      "/images/cover-default-1200x900.png",
      "/images/cover-default-1200x900.png",
      "/images/cover-default-1200x900.png"
    ],
    summary: "Gooey navbar, liquid arkaplan, dairesel galeri ve blog kartları.",
    body: `<p>Vite + Tailwind + Framer Motion ile minimal ama zengin bir portfolyo.</p>`
  },
  {
    slug: "crm-dotnet",
    title: "CRM (.NET)",
    tag: "C# • EF Core",
    cover: "/images/cover-default-1200x900.png",
    images: [
      "/images/cover-default-1200x900.png",
      "/images/cover-default-1200x900.png"
    ],
    summary: "Cari/stok yönetimi, minimal API ve repository katmanı.",
    body: `<p>.NET 8 minimal API, EF Core ve katmanlı mimari.</p>`
  },
  {
    slug: "self-hosted-server",
    title: "Self-Hosted Server",
    tag: "Docker • Cloudflare",
    cover: "/images/cover-default-1200x900.png",
    images: [
      "/images/cover-default-1200x900.png"
    ],
    summary: "Windows 10 üzerinde Docker, Caddy, Cloudflare Tunnel ile güvenli yayın.",
    body: `<p>Ev sunucusu: Docker compose ile servisler, <em>zero-trust</em> tünel ve izleme.</p>`
  }
];
