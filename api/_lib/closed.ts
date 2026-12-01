// Applications stay open until this is set to true (a manual off switch, e.g. when the queue is full).
// Also add class="closed" to <html> in public/free-websites/index.html so the page shows the closed note.

export const FORCE_CLOSED = false

export function isClosed(): boolean {
  return FORCE_CLOSED
}
