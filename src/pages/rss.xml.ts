import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedEvents, SITE } from '../lib/events';

export async function GET(context: APIContext) {
  const events = await getPublishedEvents();

  return rss({
    title: `${SITE.name} イベント情報`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items: events.map((event) => ({
      title: event.data.title,
      description: event.data.description,
      pubDate: event.data.date,
      link: `/events/${event.id}/`,
    })),
    customData: '<language>ja</language>',
  });
}
