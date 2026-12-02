/**
 * Resolves public static asset paths against Vite's configured BASE_URL
 * so images and PDFs work on both root domains and subpath hosts (e.g. GitHub Pages).
 */
export function assetUrl(path: string): string {
  if (!path || /^(https?:)?\/\//i.test(path) || path.startsWith('data:') || path.startsWith('blob:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}
