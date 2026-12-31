import fs from 'node:fs';
import path from 'node:path';
import matter from 'front-matter';
import { requireStudioCover } from './daily-blog-pipeline.mjs';

const blogDir = path.resolve('content/blog');
const queueDir = path.resolve('scripts/comparisons');
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
const queue = fs.readdirSync(queueDir).filter(file => file.endsWith('.md')).sort()
  .map(file => matter(fs.readFileSync(path.join(queueDir, file), 'utf8')));

for (const { attributes, body } of queue) {
  if (!/^promp-vs-[a-z0-9-]+$/.test(attributes.slug) || !attributes.title || body.trim().split(/\s+/).length < 1500) {
    throw new Error(`Artigo inválido: ${attributes.slug}`);
  }
}

const published = queue.filter(({ attributes }) => fs.existsSync(path.join(blogDir, `${attributes.slug}.md`)));
const publishedToday = published.some(({ attributes }) => {
  const article = matter(fs.readFileSync(path.join(blogDir, `${attributes.slug}.md`), 'utf8'));
  return article.attributes.date === today;
});
const next = queue.find(({ attributes }) => !fs.existsSync(path.join(blogDir, `${attributes.slug}.md`)));

if (publishedToday || !next) {
  console.log(publishedToday ? 'Comparativo já publicado hoje.' : 'Série de comparativos concluída.');
} else if (next.attributes.publishFrom > today) {
  console.log(`Próximo comparativo (${next.attributes.slug}) agendado para ${next.attributes.publishFrom}.`);
} else {
  const { attributes, body } = next;
  const coverImage = await requireStudioCover(attributes.slug);
  const { badge, color1, color2, publishFrom, ...metadata } = attributes;
  const frontmatter = {
    ...metadata,
    date: today,
    author: 'Equipe Promp',
    authorRole: 'Especialistas em atendimento e automação comercial',
    authorAvatar: '/images/3d-icon-ia-promp.svg',
    coverImage,
    coverAlt: attributes.title,
    featured: false
  };
  const yaml = Object.entries(frontmatter).map(([key, value]) => `${key}: ${JSON.stringify(value)}`).join('\n');
  fs.writeFileSync(path.join(blogDir, `${attributes.slug}.md`), `---\n${yaml}\n---\n\n${body.trim()}\n`, { flag: 'wx' });
  console.log(`Publicado: ${attributes.title}`);
}

// O sitemap estático precisa acompanhar os artigos publicados no servidor sem rebuild.
const sitemapPath = path.resolve('public/sitemap.xml');
let sitemap = fs.readFileSync(sitemapPath, 'utf8');
const entries = [];
if (!sitemap.includes('<loc>https://promp.com.br/blog</loc>')) {
  entries.push('  <url><loc>https://promp.com.br/blog</loc></url>');
}
for (const { attributes } of queue) {
  const file = path.join(blogDir, `${attributes.slug}.md`);
  const url = `https://promp.com.br/blog/${attributes.slug}`;
  if (fs.existsSync(file) && !sitemap.includes(`<loc>${url}</loc>`)) {
    const { attributes: article } = matter(fs.readFileSync(file, 'utf8'));
    entries.push(`  <url><loc>${url}</loc><lastmod>${article.date}</lastmod></url>`);
  }
}
if (entries.length) {
  sitemap = sitemap.replace('</urlset>', `${entries.join('\n')}\n</urlset>`);
  fs.writeFileSync(sitemapPath, sitemap);
}
