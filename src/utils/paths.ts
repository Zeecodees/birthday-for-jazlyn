/**
 * Resolves a public asset path against Vite's base URL (e.g. /island-for-you/).
 * Ensures assets load correctly on GitHub Pages, local development, or any base subpath.
 */
export function getAssetUrl(path: string): string {
  if (!path) return '';
  // If already an absolute URL (http://, https://) or URI scheme (blob:, data:), return as-is
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('blob:') ||
    path.startsWith('data:')
  ) {
    return path;
  }

  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  // Prevent duplicate base if path already contains the base prefix
  const baseWithoutLeadingSlash = cleanBase.startsWith('/') ? cleanBase.slice(1) : cleanBase;
  if (baseWithoutLeadingSlash && cleanPath.startsWith(baseWithoutLeadingSlash)) {
    return `${cleanBase.startsWith('/') ? '/' : ''}${cleanPath}`;
  }

  return `${cleanBase}${cleanPath}`;
}
