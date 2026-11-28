const SITE = 'https://sagarpanda.com';

/** Schema.org BreadcrumbList from [name, path] pairs (what Google shows as the breadcrumb trail). */
export function breadcrumbList(items: [name: string, path: string][]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: SITE + path
    }))
  };
}
