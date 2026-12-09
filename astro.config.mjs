import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE_URL = 'https://hotelhalny.pl';

function getAlternatePair(urlString) {
  const { pathname } = new URL(urlString);
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;

  if (normalized === '/' || normalized === '/en/') {
    return { pl: `${SITE_URL}/`, en: `${SITE_URL}/en/` };
  }
  if (normalized === '/apartamenty/' || normalized === '/en/apartments/') {
    return { pl: `${SITE_URL}/apartamenty/`, en: `${SITE_URL}/en/apartments/` };
  }
  if (normalized === '/galeria/' || normalized === '/en/gallery/') {
    return { pl: `${SITE_URL}/galeria/`, en: `${SITE_URL}/en/gallery/` };
  }
  if (normalized === '/kontakt/' || normalized === '/en/contact/') {
    return { pl: `${SITE_URL}/kontakt/`, en: `${SITE_URL}/en/contact/` };
  }
  if (normalized.startsWith('/apartamenty/')) {
    const slug = normalized.slice('/apartamenty/'.length);
    return { pl: `${SITE_URL}/apartamenty/${slug}`, en: `${SITE_URL}/en/apartments/${slug}` };
  }
  if (normalized.startsWith('/en/apartments/')) {
    const slug = normalized.slice('/en/apartments/'.length);
    return { pl: `${SITE_URL}/apartamenty/${slug}`, en: `${SITE_URL}/en/apartments/${slug}` };
  }

  return { pl: urlString, en: urlString };
}

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      lastmod: new Date(),
      serialize(item) {
        const { pathname } = new URL(item.url);
        const pair = getAlternatePair(item.url);

        item.links = [
          { lang: 'pl', url: pair.pl },
          { lang: 'en', url: pair.en },
          { lang: 'x-default', url: pair.pl },
        ];

        if (pathname === '/' || pathname === '/en/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        } else if (pathname === '/apartamenty/' || pathname === '/en/apartments/') {
          item.priority = 0.9;
          item.changefreq = 'weekly';
        } else if (pathname.startsWith('/apartamenty/') || pathname.startsWith('/en/apartments/')) {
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
