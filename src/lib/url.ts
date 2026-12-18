/** Prefixes a site path such as "/notes/" with the base path the site is served from. */
export const url = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
