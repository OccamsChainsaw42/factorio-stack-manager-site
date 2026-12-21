import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { tabsOf } from './tabs';

// Previous and Next stay inside the open tab.
export const onRequest = defineRouteMiddleware(({ locals }) => {
  const route = locals.starlightRoute;
  const links = tabsOf(route.sidebar).find((tab) => tab.current)?.links;
  if (!links) return;
  const at = links.findIndex((link) => link.isCurrent);
  route.pagination.prev = links[at - 1];
  route.pagination.next = links[at + 1];
});
