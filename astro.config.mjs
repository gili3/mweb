import { defineConfig } from 'astro/config';

// الدومين والمسار الأساسي يأتيان من متغيّرات البيئة (يضبطها workflow النشر):
//   SITE_URL  مثل https://maqdi.example أو https://<owner>.github.io
//   SITE_BASE مثل /  (دومين مخصص) أو /maqdi (GitHub Pages لمستودع عادي)
export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.SITE_BASE || '/',
  output: 'static',
  // نفس صيغة الروابط في موقع Eleven: /privacy-policy.html /terms.html /delete-account.html
  build: { format: 'file' },
  compressHTML: true,
});
