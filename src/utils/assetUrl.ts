/**
 * Resolves public static asset paths against Vite's configured BASE_URL
 * so images and PDFs work on both root domains and subpath hosts (e.g. GitHub Pages),
 * while blocking unsafe URL schemes.
 */
export function assetUrl(path: string): string {
  const trimmed = path.trim();
  if (!trimmed) return '';

  // Block dangerous script/data schemes in asset paths
  if (/^(javascript|vbscript|data):/i.test(trimmed)) {
    return '';
  }

  // Only allow explicit http(s) URLs if remote; otherwise confine to local base path
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  if (trimmed.startsWith('//')) {
    return '';
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = trimmed.startsWith('/') ? trimmed.slice(1) : trimmed;
  return `${normalizedBase}${normalizedPath}`;
}
