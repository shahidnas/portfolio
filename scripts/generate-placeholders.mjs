/**
 * Generates branded gradient SVG placeholders for projects, blog covers,
 * testimonial avatars and the author photo. Run with: `node scripts/generate-placeholders.mjs`
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, '..', 'public');

function ensureDir(p) {
  mkdirSync(dirname(p), { recursive: true });
}

function escapeXml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** A premium 16:10 gradient cover with grid, glow and label. */
function coverSvg({ title, subtitle, from, to, width = 1200, height = 750 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0b0b14"/>
      <stop offset="1" stop-color="#05050a"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="0%" r="80%">
      <stop offset="0" stop-color="${from}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${from}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.04"/>
    </pattern>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  <rect width="${width}" height="${height}" fill="url(#grid)"/>
  <rect width="${width}" height="${height}" fill="url(#glow)"/>
  <circle cx="${width - 140}" cy="${height - 110}" r="180" fill="url(#accent)" opacity="0.18"/>
  <circle cx="120" cy="120" r="90" fill="url(#accent)" opacity="0.14"/>
  <g transform="translate(80, ${height / 2 - 40})">
    <rect x="0" y="-46" width="64" height="64" rx="16" fill="url(#accent)"/>
    <text x="0" y="64" font-family="Segoe UI, Arial, sans-serif" font-size="58" font-weight="700" fill="#ffffff">${escapeXml(title)}</text>
    <text x="2" y="108" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="500" fill="#ffffff" opacity="0.6">${escapeXml(subtitle)}</text>
  </g>
</svg>`;
}

/** A circular avatar with initials. */
function avatarSvg({ initials, from, to, size = 200 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none">
  <defs>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size}" fill="#0b0b14"/>
  <rect x="8" y="8" width="${size - 16}" height="${size - 16}" rx="${size}" fill="url(#a)" opacity="0.9"/>
  <text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI, Arial, sans-serif" font-size="${size * 0.36}" font-weight="700" fill="#ffffff">${escapeXml(initials)}</text>
</svg>`;
}

const palette = {
  emerald: ['#10b981', '#14b8a6'],
  blue: ['#3b82f6', '#6366f1'],
  sky: ['#0ea5e9', '#06b6d4'],
  lime: ['#84cc16', '#16a34a'],
  violet: ['#8b5cf6', '#9333ea'],
  amber: ['#f59e0b', '#ea580c'],
  rose: ['#f43f5e', '#db2777'],
  fuchsia: ['#d946ef', '#7c3aed'],
  cyan: ['#06b6d4', '#2563eb'],
  indigo: ['#6366f1', '#2563eb'],
  teal: ['#14b8a6', '#059669'],
  purple: ['#a855f7', '#d946ef'],
  green: ['#22c55e', '#059669'],
  orange: ['#f97316', '#ef4444'],
};

const projects = [
  ['dealon-property', 'DealOn Property', 'Real Estate Marketplace', palette.emerald],
  ['steptosoft', 'StepToSoft', 'Corporate Platform', palette.blue],
  ['marengo', 'Marengo Asia', 'Healthcare Network', palette.sky],
  ['eco-village', 'Eco Village', 'Sustainable Living', palette.lime],
  ['stackly', 'Stackly', 'HR Management Platform', palette.violet],
  ['arkos-wbw', 'Arkos WBW', 'Insurance Analytics', palette.amber],
  ['belforbes', 'Belforbes', 'Flight & Jet Booking', palette.rose],
  ['mebook-meta', 'Mebook Meta', 'Media Marketplace', palette.fuchsia],
  ['eagle-runner', 'Eagle Runner', 'Move-to-Earn DApp', palette.cyan],
  ['magic-audit', 'magicAudit', 'AI Monitoring', palette.indigo],
  ['insurance-nlq', 'insuranceNLQ', 'AI Insurance Chatbot', palette.teal],
  ['magic-cx', 'MagicCX', 'Video Conferencing', palette.purple],
  ['ezhealth', 'EzHealth', 'Healthcare Platform', palette.green],
  ['ht360', 'HT360', 'Doctor Appointments', palette.sky],
  ['travmeds', 'TravMeds', 'Medicine Finder', palette.orange],
];

for (const [slug, title, subtitle, [from, to]] of projects) {
  const out = join(PUBLIC, 'images', 'projects', `${slug}.svg`);
  ensureDir(out);
  writeFileSync(out, coverSvg({ title, subtitle, from, to }));
}

const blog = [
  ['nextjs-app-router', 'Next.js App Router', 'Performance Guide', palette.blue],
  ['rag-systems', 'Production RAG', 'AI Engineering', palette.teal],
  ['react-performance', 'React Performance', 'Patterns 2026', palette.violet],
  ['cloud-native', 'Cloud Native', 'DevOps & CI/CD', palette.sky],
  ['lighthouse', '95+ Lighthouse', 'Web Performance', palette.amber],
];

for (const [slug, title, subtitle, [from, to]] of blog) {
  const out = join(PUBLIC, 'images', 'blog', `${slug}.svg`);
  ensureDir(out);
  writeFileSync(out, coverSvg({ title, subtitle, from, to }));
}

const avatars = [
  ['avatar-1', 'JM', palette.blue],
  ['avatar-2', 'SL', palette.rose],
  ['avatar-3', 'DT', palette.emerald],
  ['avatar-4', 'AR', palette.amber],
  ['avatar-5', 'MC', palette.violet],
  ['avatar-6', 'LS', palette.teal],
];

for (const [slug, initials, [from, to]] of avatars) {
  const out = join(PUBLIC, 'images', 'testimonials', `${slug}.svg`);
  ensureDir(out);
  writeFileSync(out, avatarSvg({ initials, from, to }));
}

// Author portrait
const authorOut = join(PUBLIC, 'images', 'ashraf-jamil.svg');
ensureDir(authorOut);
writeFileSync(
  authorOut,
  avatarSvg({ initials: 'AJ', from: '#8b5cf6', to: '#ec4899', size: 480 }),
);

console.log('✓ Generated placeholder images.');
