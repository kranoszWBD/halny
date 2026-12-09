import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE_URL = (process.env.SITE_URL || 'https://hotelhalny.pl').replace(/\/+$/, '');
const RAW_BASE = process.env.BASE_PATH || '/';
const BASE_PREFIX = RAW_BASE === '/' ? '' : `/${RAW_BASE.replace(/^\/+|\/+$/g, '')}`;

function getAlternatePair(urlString) {
  const { pathname } = new URL(urlString);
  const stripped = BASE_PREFIX && pathname.startsWith(BASE_PREFIX)
    ? pathname.slice(BASE_PREFIX.length) || '/'
    : pathname;
  const normalized = stripped.endsWith('/') ? stripped : `${stripped}/`;
  const originWithBase = `${SITE_URL}${BASE_PREFIX}`;

  if (normalized === '/' || normalized === '/en/') {
    return { pl: `${originWithBase}/`, en: `${originWithBase}/en/` };
  }
  if (normalized === '/apartamenty/' || normalized === '/en/apartments/') {
    return { pl: `${originWithBase}/apartamenty/`, en: `${originWithBase}/en/apartments/` };
  }
  if (normalized === '/galeria/' || normalized === '/en/gallery/') {
    return { pl: `${originWithBase}/galeria/`, en: `${originWithBase}/en/gallery/` };
  }
  if (normalized === '/kontakt/' || normalized === '/en/contact/') {
    return { pl: `${originWithBase}/kontakt/`, en: `${originWithBase}/en/contact/` };
  }
  if (normalized.startsWith('/apartamenty/')) {
    const slug = normalized.slice('/apartamenty/'.length);
    return { pl: `${originWithBase}/apartamenty/${slug}`, en: `${originWithBase}/en/apartments/${slug}` };
  }
  if (normalized.startsWith('/en/apartments/')) {
    const slug = normalized.slice('/en/apartments/'.length);
    return { pl: `${originWithBase}/apartamenty/${slug}`, en: `${originWithBase}/en/apartments/${slug}` };
  }

  return { pl: urlString, en: urlString };
}

export default defineConfig({
  site: SITE_URL,
  base: RAW_BASE,
  integrations: [
    sitemap({
      lastmod: new Date(),
      serialize(item) {
        const { pathname } = new URL(item.url);
        const stripped = BASE_PREFIX && pathname.startsWith(BASE_PREFIX)
          ? pathname.slice(BASE_PREFIX.length) || '/'
          : pathname;
        const pair = getAlternatePair(item.url);

        item.links = [
          { lang: 'pl', url: pair.pl },
          { lang: 'en', url: pair.en },
          { lang: 'x-default', url: pair.pl },
        ];

        if (stripped === '/' || stripped === '/en/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (stripped === '/apartamenty/' || stripped === '/en/apartments/') {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else if (stripped.startsWith('/apartamenty/') || stripped.startsWith('/en/apartments/')) {
          item.priority = 0.85;
          item.changefreq = 'weekly';
        } else {
          item.priority = 0.7;
          item.changefreq = 'monthly';
        }

        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
