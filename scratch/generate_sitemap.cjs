const fs = require('fs');
const path = require('path');

const beritaDir = path.join(__dirname, '../src/content/berita');
const mdFiles = fs.readdirSync(beritaDir).filter(f => f.endsWith('.md') && !f.startsWith('_'));

const articles = [];
for (const f of mdFiles) {
  const c = fs.readFileSync(path.join(beritaDir, f), 'utf8');
  const slug = f.replace('.md', '');
  const tMatch = c.match(/tanggal:\s*['"]?([^'"\r\n]+)['"]?/);
  const jMatch = c.match(/judul:\s*['"]?([^'"\r\n]+)['"]?/);
  const g1Match = c.match(/gambar:\s*['"]?([^'"\r\n]+)['"]?/);
  const g2Match = c.match(/gambarKedua:\s*['"]?([^'"\r\n]+)['"]?/);
  const cap2Match = c.match(/captionGambarKedua:\s*['"]?([^'"\r\n]+)['"]?/);
  
  const tanggal = tMatch ? tMatch[1].trim() : '2026-11-30';
  const judul = jMatch ? jMatch[1].trim() : slug;
  const lastmod = tanggal.split('T')[0];
  const gambar = g1Match ? g1Match[1].trim() : '';
  const gambarKedua = g2Match ? g2Match[1].trim() : '';
  const captionKedua = cap2Match ? cap2Match[1].trim() : judul;

  articles.push({ slug, judul, tanggal, lastmod, gambar, gambarKedua, captionKedua });
}

// Sort articles by date descending
articles.sort((a, b) => b.tanggal.localeCompare(a.tanggal));
console.log('Total articles found:', articles.length);

const staticPages = [
  { loc: 'https://maganginformatika.web.id/', lastmod: '2026-11-20', changefreq: 'daily', priority: '1.0', images: [
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-1.webp', title: 'Program Magang Informatika SMK dan Mahasiswa Malang Gemilang Training' },
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-2.webp', title: 'Suasana Pendampingan dan Mentoring Praktisi Industri Teknologi' }
  ]},
  { loc: 'https://maganginformatika.web.id/program/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.9', images: [
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-2.webp', title: 'Daftar Pilihan Program dan Posisi Magang Kejuruan Informatika' }
  ]},
  { loc: 'https://maganginformatika.web.id/program/magang-smk/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.9', images: [
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-3.webp', title: 'Program Praktik Kerja Lapangan PKL Siswa SMK Jurusan RPL TKJ DKV' }
  ]},
  { loc: 'https://maganginformatika.web.id/program/magang-mahasiswa/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.9', images: [
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-4.webp', title: 'Program Magang Industri Riset dan Konversi SKS Mahasiswa Informatika' }
  ]},
  { loc: 'https://maganginformatika.web.id/alur-pendaftaran/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.9', images: [
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-1.webp', title: 'Alur dan Tahapan Seleksi Masuk Magang Gemilang Training Malang' }
  ]},
  { loc: 'https://maganginformatika.web.id/pendaftaran/', lastmod: '2026-11-20', changefreq: 'daily', priority: '0.9' },
  { loc: 'https://maganginformatika.web.id/pendaftaran/form/', lastmod: '2026-11-20', changefreq: 'daily', priority: '0.85' },
  { loc: 'https://maganginformatika.web.id/daftar/', lastmod: '2026-11-20', changefreq: 'daily', priority: '0.85' },
  { loc: 'https://maganginformatika.web.id/daftar/form/', lastmod: '2026-11-20', changefreq: 'daily', priority: '0.85' },
  { loc: 'https://maganginformatika.web.id/blog/', lastmod: '2026-12-01', changefreq: 'daily', priority: '0.9' },
  { loc: 'https://maganginformatika.web.id/mitra/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.8' },
  { loc: 'https://maganginformatika.web.id/untuk-sekolah-kampus/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.8' },
  { loc: 'https://maganginformatika.web.id/untuk-mitra/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.8' },
  { loc: 'https://maganginformatika.web.id/galeri/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.8', images: [
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-1.webp', title: 'Dokumentasi Pembekalan dan Pelatihan Praktik Peserta Magang' },
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-2.webp', title: 'Sesi Mentoring Langsung Bersama Mentor Praktisi Industri' },
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-3.webp', title: 'Kerja Sama Tim Peserta Magang Menyelesaikan Proyek Digital' },
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-4.webp', title: 'Penerimaan Sertifikat Resmi Kelulusan Program Magang Industri' }
  ]},
  { loc: 'https://maganginformatika.web.id/portofolio/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.8', images: [
    { loc: 'https://maganginformatika.web.id/images/galeri/galeri-3.webp', title: 'Karya dan Portofolio Hasil Studi Kasus Peserta Magang Gemilang Training' }
  ]},
  { loc: 'https://maganginformatika.web.id/cerita-alumni/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.8' },
  { loc: 'https://maganginformatika.web.id/tentang/', lastmod: '2026-11-20', changefreq: 'monthly', priority: '0.8', images: [
    { loc: 'https://maganginformatika.web.id/images/tentang/about-1.webp', title: 'Kurasi Silabus Teruji dan Standar Industri Gemilang Training Malang' },
    { loc: 'https://maganginformatika.web.id/images/tentang/about-2.webp', title: 'Dukungan Mentoring Terpadu Praktisi Industri Berpengalaman' },
    { loc: 'https://maganginformatika.web.id/images/tentang/about-3.webp', title: 'Jaminan Legalitas Resmi dan Sertifikasi Kemitraan Vokasi' }
  ]},
  { loc: 'https://maganginformatika.web.id/faq/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.75' },
  { loc: 'https://maganginformatika.web.id/unduhan/', lastmod: '2026-11-20', changefreq: 'weekly', priority: '0.75' },
  { loc: 'https://maganginformatika.web.id/kontak/', lastmod: '2026-11-20', changefreq: 'monthly', priority: '0.7' },
  { loc: 'https://maganginformatika.web.id/kebijakan-privasi/', lastmod: '2026-11-20', changefreq: 'monthly', priority: '0.5' },
  { loc: 'https://maganginformatika.web.id/syarat-ketentuan/', lastmod: '2026-11-20', changefreq: 'monthly', priority: '0.5' }
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset\n  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"\n>\n\n  <!-- Halaman Utama & Statis -->\n`;

for (const p of staticPages) {
  xml += `  <url>\n    <loc>${escapeXml(p.loc)}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n`;
  if (p.images && p.images.length > 0) {
    for (const img of p.images) {
      xml += `    <image:image>\n      <image:loc>${escapeXml(img.loc)}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>\n    </image:image>\n`;
    }
  }
  xml += `  </url>\n\n`;
}

xml += `  <!-- ========================================== -->\n  <!-- ARTIKEL BLOG & EDUKASI MAGANG              -->\n  <!-- ========================================== -->\n\n`;

for (const a of articles) {
  xml += `  <url>\n    <loc>${escapeXml(`https://maganginformatika.web.id/blog/${a.slug}/`)}</loc>\n    <lastmod>${a.lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n`;
  if (a.gambar) {
    const fullImg = a.gambar.startsWith('http') ? a.gambar : `https://maganginformatika.web.id${a.gambar}`;
    xml += `    <image:image>\n      <image:loc>${escapeXml(fullImg)}</image:loc>\n      <image:title>${escapeXml(a.judul)}</image:title>\n    </image:image>\n`;
  }
  if (a.gambarKedua) {
    const fullImg2 = a.gambarKedua.startsWith('http') ? a.gambarKedua : `https://maganginformatika.web.id${a.gambarKedua}`;
    xml += `    <image:image>\n      <image:loc>${escapeXml(fullImg2)}</image:loc>\n      <image:title>${escapeXml(a.captionKedua || a.judul)}</image:title>\n    </image:image>\n`;
  }
  xml += `  </url>\n\n`;
}

xml += `</urlset>\n`;

const sitemapPath = path.join(__dirname, '../public/sitemap.xml');
fs.writeFileSync(sitemapPath, xml, 'utf8');
console.log('Successfully generated public/sitemap.xml');
console.log('Total URLs written:', staticPages.length + articles.length);
