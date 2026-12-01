import { getCollection, type CollectionEntry } from 'astro:content';
import { pathTo } from '../site';

export type Writing = CollectionEntry<'writing'>;

export async function publicWriting() {
  const entries = await getCollection('writing', ({ data }) =>
    data.visibility === 'public' && data.draft === false && data.permissionStatus === 'granted'
  );
  return entries.sort((a, b) =>
    a.data.editorialOrder - b.data.editorialOrder ||
    (b.data.date ?? '').localeCompare(a.data.date ?? '') || a.data.title.localeCompare(b.data.title)
  );
}

export function localArticlePath({ id, data, body }: Writing) {
  return data.externalUrl || data.listingOnly || (data.printEdition && !body?.trim())
    ? undefined
    : pathTo(`writing/${id}/`);
}

export function readingLink(entry: Writing) {
  return entry.data.externalUrl ?? localArticlePath(entry);
}

export function displayDate(date: string) {
  return date.length === 4 ? date : new Intl.DateTimeFormat('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  }).format(new Date(date + 'T00:00:00Z'));
}
