const canonicalPathAliases: Record<string, string> = {
  '/about': '/about-village',
  '/attractions': '/tourism',
  '/events': '/news-updates',
  '/festivals': '/culture',
  '/infrastructure/rrr-nalgonda': '/news-updates',
  '/nri': '/nri-contributions',
  '/services': '/farmers-corner',
};

export function getCanonicalPathname(pathname: string) {
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return canonicalPathAliases[normalizedPath] ?? normalizedPath;
}

export function getCanonicalUrl(pathname: string, origin: string) {
  return new URL(getCanonicalPathname(pathname), origin).href;
}

export function serializeJsonLd(data: unknown) {
  const serialized = JSON.stringify(data);
  if (serialized === undefined) {
    throw new Error('Unable to serialize structured data.');
  }
  return serialized.replace(/</g, '\\u003c');
}
