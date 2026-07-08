export function extractArticleSlugFromUrl(url: string): string {
  const marker = '/article/';
  const markerIndex = url.indexOf(marker);

  if (markerIndex === -1) {
    throw new Error(`The current URL does not contain an article slug: ${url}`);
  }

  return url.slice(markerIndex + marker.length).split(/[?#]/)[0];
}
