import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { tabsOf } from './tabs';

export const onRequest = defineRouteMiddleware(({ locals, url }) => {
  const route = locals.starlightRoute;
  // The home page gets the phone menu too. Its styles hide the sidebar that comes with it on a wide screen.
  if (url.pathname === '/') route.hasSidebar = true;
  // Previous and Next stay inside the open tab.
  const links = tabsOf(route.sidebar).find((tab) => tab.current)?.links;
  if (!links) return;
  const at = links.findIndex((link) => link.isCurrent);
  route.pagination.prev = links[at - 1];
  route.pagination.next = links[at + 1];
});
