// Limits a requested page to the last page. With no items the last page is 1.
export function clampPage(page: number, total: number, limit: number): number {
  return Math.min(page, Math.max(1, Math.ceil(total / limit)));
}
