import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';

/**
 * Scrolls to an in-page section, keeping it clear of the sticky header.
 *
 * Why this exists instead of the router's built-in scrolling:
 *  - anchorScrolling calls scrollIntoView in a way that ignores CSS
 *    scroll-margin-top, so sections landed with their heading hidden behind
 *    the sticky header;
 *  - scrollPositionRestoration fires its own scrollTo({top: 0}) *after* our
 *    handler, which undid section jumps entirely.
 *
 * Reading the offset from the element's own computed scroll-margin-top keeps
 * the CSS as the single source of truth — change --anchor-offset in
 * styles.scss and every caller follows.
 */
@Injectable({ providedIn: 'root' })
export class AnchorScroll {
  private readonly doc = inject(DOCUMENT);

  /**
   * Absolute document Y for a fragment: the element's offset within the
   * document minus its scroll-margin.
   *
   * Deliberately NOT derived from the current scrollY. An earlier version
   * computed `scrollY + rect.top - offset`, which is self-referential: each
   * retry recomputed the target from wherever the page already was, so it
   * converged on the wrong value (traced: a single scrollTo to 1823 when the
   * anchor was at 2265).
   */
  private absoluteTop(fragment: string): number | null {
    const el = this.doc.getElementById(fragment);
    if (!el) return null;
    const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    return Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
  }

  /**
   * Scroll the element into view, honouring its scroll-margin-top.
   *
   * Does NOT touch the URL. The router already put the fragment into history
   * via routerLink; writing it again with replaceState() overwrote that entry
   * and destroyed the Back button's target.
   */
  to(fragment: string, behavior: ScrollBehavior = 'smooth'): boolean {
    const top = this.absoluteTop(fragment);
    if (top === null) return false;

    window.scrollTo({ top, behavior });
    return true;
  }

  /**
   * Scroll after a navigation, when the target section may not be rendered yet
   * or the browser is about to apply its own history scroll restoration.
   */
  afterRender(fragment: string): void {
    if (this.to(fragment, 'auto')) {
      this.hold(fragment);
      return;
    }
    this.hold(fragment);
  }

  /**
   * Re-assert the absolute target across a window of frames. The browser
   * restores history scroll asynchronously after NavigationEnd; without this it
   * lands after we have finished and the page sits short of the anchor.
   */
  private hold(fragment: string): void {
    let frames = 0;
    const tick = () => {
      const target = this.absoluteTop(fragment);
      if (target !== null && Math.abs(window.scrollY - target) > 1) {
        window.scrollTo({ top: target, behavior: 'auto' });
      }
      if (++frames < 30) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}
