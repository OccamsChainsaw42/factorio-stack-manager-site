import type { StarlightRouteData } from '@astrojs/starlight/route-data';

type Entry = StarlightRouteData['sidebar'][number];
type Link = Extract<Entry, { type: 'link' }>;

export const linksIn = (entries: Entry[]): Link[] =>
  entries.flatMap((entry) => (entry.type === 'link' ? [entry] : linksIn(entry.entries)));

/** Each top-level sidebar group is a tab. It opens on its first page. */
export const tabsOf = (sidebar: Entry[]) =>
  sidebar.flatMap((group) => {
    if (group.type !== 'group') return [];
    const links = linksIn(group.entries);
    return [{ label: group.label, href: links[0].href, entries: group.entries, links, current: links.some((l) => l.isCurrent) }];
  });
