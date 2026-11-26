const INTERACTIVE_CONTROL_SELECTOR =
  'button, a[href], [role="button"], [role="tab"], [role="link"], summary';

/**
 * Returns true when a global study keyboard shortcut should be ignored:
 * - a modal dialog (`[role="dialog"]`) is currently open, OR
 * - the event target is an editable field or interactive control.
 */
export function shouldIgnoreGlobalShortcut(event: KeyboardEvent): boolean {
  if (typeof document !== 'undefined' && document.querySelector('[role="dialog"]') !== null) {
    return true;
  }

  const target = event.target;
  if (!(target instanceof Element)) {
    return false;
  }

  if (target instanceof HTMLElement) {
    const tagName = target.tagName;
    if (
      tagName === 'INPUT' ||
      tagName === 'TEXTAREA' ||
      tagName === 'SELECT' ||
      target.isContentEditable
    ) {
      return true;
    }
  }

  if (target.closest('[contenteditable="true"], [contenteditable=""]') !== null) {
    return true;
  }

  return target.closest(INTERACTIVE_CONTROL_SELECTOR) !== null;
}
