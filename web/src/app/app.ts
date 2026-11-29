import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { ContentService } from './content.service';
import { Header } from './components/header';
import { Footer } from './components/footer';
import { AnchorScroll } from './anchor-scroll';

/**
 * App shell. The header and footer live HERE, once, rather than being repeated
 * in every page component.
 *
 * Two reasons this was centralised:
 *  1. Consistency — a page could not forget the footer, or include it twice.
 *  2. Short pages (the blog placeholder was 643px of content in a 900px
 *     viewport) left the footer floating mid-screen with dead space under it,
 *     because nothing was holding the page open. The flex column here with
 *     min-height:100dvh makes <main> absorb the slack instead.
 *
 * Also restores deep links: GitHub Pages has no URL rewriting, so a request for
 * e.g. /oferta/lider-w-zmianie returns 404.html, which stashes the path in
 * sessionStorage and redirects to the root. We replay it here so the router
 * resolves the original URL.
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  template: `
    <div class="flex min-h-[100dvh] flex-col">
      <jo-header />
      <main class="flex-1">
        <router-outlet />
      </main>
      <jo-footer />
    </div>
  `,
})
export class App {
  private readonly router = inject(Router);
  private readonly anchors = inject(AnchorScroll);
  private readonly content = inject(ContentService);

  /** Router URL before the most recent navigation. */
  private lastUrl = '';

  constructor() {
    this.lastUrl = this.router.url;
    void this.content.load();
    this.restoreDeepLink();
    this.restoreScrollOnBack();
  }

  /**
   * The router's own scrollPositionRestoration is disabled (it also resets
   * section jumps to the top — see app.config.ts), so returning from a program
   * page to a section link has to be handled here.
   */
  private restoreScrollOnBack(): void {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => {
        const target = this.router.url;
        const from = this.lastUrl;
        this.lastUrl = target;

        // A popstate Back to a URL that carried a fragment: the browser
        // restored the url but not the scroll, so do it.
        const frag = fragmentOf(target);
        if (!frag) return;
        if (routeOf(from) === routeOf(target)) return; // same route
        this.anchors.afterRender(frag);
      });
  }

  private restoreDeepLink(): void {
    const KEY = 'jo:redirect';
    let stored: string | null = null;
    try {
      stored = sessionStorage.getItem(KEY);
      if (stored) sessionStorage.removeItem(KEY);
    } catch {
      return; // private mode / storage disabled — nothing to restore
    }

    if (!stored || !stored.startsWith('/')) return;
    // Ignore the bounce back to root itself.
    if (stored === '/' || stored.startsWith('/#')) return;

    void this.router.navigateByUrl(stored);
  }
}

/** Pull "#realizacje" out of a router URL. */
function fragmentOf(url: string): string | null {
  const i = url.indexOf('#');
  return i === -1 ? null : url.slice(i + 1);
}

/** The path without any fragment. */
function routeOf(url: string): string {
  return url.split('#')[0];
}
