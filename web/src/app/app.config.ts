import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withRouterConfig } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // ContentService loads /content/*.json at runtime.
    provideHttpClient(withFetch()),
    provideRouter(
      routes,
      /*
       * Section links (Oferta, O mnie, Realizacje, Kontakt) are router
       * navigations carrying a fragment.
       *
       * anchorScrolling is deliberately OFF. Angular's implementation calls
       * scrollIntoView without honouring scroll-margin-top, so every anchor
       * landed with the section title hidden behind the sticky header (verified:
       * section top=0 vs header bottom=91). Native scrollIntoView and CSS
       * scroll-margin-top do respect it. ScrollingToFragment() in home.ts does
       * it properly and also works when you are already on the page.
       *
       * scrollPositionRestoration stays on so going Back from a program page
       * returns you to the section you were reading.
       */
      /*
       * Section links (Oferta, O mnie, Realizacje, Kontakt) are router
       * navigations carrying a fragment.
       *
       * Both options are OFF on purpose:
       *  - anchorScrolling calls scrollIntoView in a way that ignores CSS
       *    scroll-margin-top, so sections landed with their heading hidden
       *    behind the sticky header.
       *  - scrollPositionRestoration fires its own scrollTo({top: 0}) AFTER
       *    our handler runs (traced at runtime), undoing the scroll entirely.
       *
       * AnchorScroll (src/app/anchor-scroll.ts) does both jobs instead: it
       * reads each element's computed scroll-margin-top and scrolls to match,
       * retrying across frames so nothing can clobber it. And because it is
       * our own code, going Back from a program page is handled explicitly in
       * App.restoreDeepLink().
       */
      withInMemoryScrolling({
        anchorScrolling: 'disabled',
        scrollPositionRestoration: 'disabled',
      }),
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
    ),
  ],
};
