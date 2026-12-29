import { getCollection, type CollectionEntry } from 'astro:content';

export type EventEntry = CollectionEntry<'events'>;

export const SITE = {
  name: 'GDG Oita',
  fullName: 'Google Developer Group Oita',
  tagline: '大分から、Google技術でつながる開発者コミュニティ',
  description:
    'GDG Oita（Google Developer Group Oita）は、大分県を中心に活動する開発者コミュニティです。AI / Gemini、Android / XR、Google Cloud、Web / Flutter などの勉強会・ハンズオン・交流会の活動履歴とイベント告知を発信しています。',
  url: 'https://gdg.oitan.jp',
  locale: 'ja_JP',
  hashtag: '#GDGOita',
  xHandle: '@gdgoita',
  links: {
    x: 'https://x.com/gdgoita',
    discord: 'https://discord.gg/KTXZUSRSws',
    connpass: 'https://gdg-oita.connpass.com/',
    bevy: 'https://gdg.community.dev/gdg-oita/',
    github: 'https://github.com/GDGOita/web',
    coc: 'https://developers.google.com/community-guidelines',
    gdgProgram: 'https://gdg.community.dev/',
  },
  defaultOgImage: '/ogp/default.png',
} as const;

export async function getPublishedEvents(): Promise<EventEntry[]> {
  const all = await getCollection('events', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

function getTodayTokyoDateKey(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function toUtcDateKey(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isUpcomingEvent(event: EventEntry): boolean {
  if (event.data.status === 'upcoming') return true;
  if (event.data.status === 'past') return false;
  return toUtcDateKey(event.data.date) >= getTodayTokyoDateKey();
}

export function formatEventDate(date: Date): string {
  return new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(date);
}

export function formatEventDateShort(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${year}.${month}.${day}`;
}

export function formatEventDateTimeRange(event: EventEntry): string {
  const base = formatEventDate(event.data.date);
  if (event.data.startTime && event.data.endTime) {
    return `${base} ${event.data.startTime}〜${event.data.endTime}`;
  }
  if (event.data.startTime) {
    return `${base} ${event.data.startTime}〜`;
  }
  return base;
}

export function getPillColorClass(index: number): string {
  const colors = ['pill-blue', 'pill-green', 'pill-yellow', 'pill-red'];
  return colors[index % colors.length];
}
