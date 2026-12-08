/**
 * Prefix root-relative local asset paths (e.g. "/images/foo.png") with Vite's BASE_URL
 * so assets resolve both at "/" and under subpath deployments like "/catsncozy-v2/".
 */
export function withBase(path?: string): string {
  if (!path) return '';
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('data:') ||
    path.startsWith('blob:')
  ) {
    return path;
  }

  const base = (import.meta as any).env?.BASE_URL || '/';
  if (base === '/') {
    return path;
  }

  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  if (path.startsWith(cleanBase)) {
    return path;
  }

  return `${cleanBase}${path.replace(/^\/+/, '')}`;
}
