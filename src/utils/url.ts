const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** GitHub Pages demó módban az oldal egy al-útvonalon fut (pl. /merkisvabhus/). */
export const demo = base !== '';

/** Gyökér-relatív útvonalat a beállított `base` alá tesz: '/kapcsolat/' -> '/merkisvabhus/kapcsolat/' */
export const url = (path: string) => `${base}${path}`;

/** Az aktuális útvonalról leveszi a `base` előtagot. */
export const stripBase = (pathname: string) =>
  base && pathname.startsWith(base) ? pathname.slice(base.length) || '/' : pathname;
