import type { APIRoute } from 'astro';
import { pathTo } from '../site';
import { localArticlePath, publicWriting } from '../lib/writing';

export const GET: APIRoute = async ({ site, url }) => {
  const entries = await publicWriting();
  const paths = [pathTo(), pathTo('writing/'), pathTo('about/')];
  if (entries.some(({ data }) => data.type === 'Independent Commentary')) paths.push(pathTo('commentary/'));
  paths.push(...entries.map(localArticlePath).filter((path) => path !== undefined));
  const urls = paths.map((path) => {
    const href = new URL(path, site ?? url).href.replaceAll('&', '&amp;');
    return `<url><loc>${href}</loc></url>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
