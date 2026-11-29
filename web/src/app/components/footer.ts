import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AnchorScroll } from '../anchor-scroll';

@Component({
  selector: 'jo-footer',
  imports: [RouterLink],
  template: `
    <footer class="bg-plum">
      <div
        class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8 lg:px-20 lg:py-9"
      >
        <p class="text-[13px] text-plum-lav sm:text-[14px]">
          © {{ year }} Joanna Obrębska · L&amp;D Partner · Leadership &amp; Resilience
        </p>
        <nav class="flex flex-wrap gap-5 sm:gap-7" aria-label="Stopka">
          <a
            routerLink="/"
            fragment="oferta"
            (click)="onSection('oferta')"
            class="inline-flex min-h-[44px] items-center text-[13px] text-sand transition-colors hover:text-white sm:text-[14px]"
            >Oferta</a
          >
          <a
            routerLink="/"
            fragment="o-mnie"
            (click)="onSection('o-mnie')"
            class="inline-flex min-h-[44px] items-center text-[13px] text-sand transition-colors hover:text-white sm:text-[14px]"
            >O mnie</a
          >
          <a
            routerLink="/"
            fragment="realizacje"
            (click)="onSection('realizacje')"
            class="inline-flex min-h-[44px] items-center text-[13px] text-sand transition-colors hover:text-white sm:text-[14px]"
            >Realizacje</a
          >
          <a
            routerLink="/"
            fragment="kontakt"
            (click)="onSection('kontakt')"
            class="inline-flex min-h-[44px] items-center text-[13px] text-sand transition-colors hover:text-white sm:text-[14px]"
            >Kontakt</a
          >
          <a
            routerLink="blog"
            class="inline-flex min-h-[44px] items-center text-[13px] text-sand transition-colors hover:text-white sm:text-[14px]"
            >Blog</a
          >
          <a
            routerLink="polityka-prywatnosci"
            class="inline-flex min-h-[44px] items-center text-[13px] text-sand transition-colors hover:text-white sm:text-[14px]"
            >Polityka prywatności</a
          >
        </nav>
      </div>
    </footer>
  `,
})
export class Footer {
  private readonly router = inject(Router);
  private readonly anchors = inject(AnchorScroll);

  /** Same story as the header: router nav alone will not scroll. */
  onSection(fragment: string): void {
    if (this.router.url === '/') {
      this.anchors.afterRender(fragment);
    } else {
      void this.router.navigate(['/'], { fragment }).then(() => this.anchors.afterRender(fragment));
    }
  }

  protected readonly year = new Date().getFullYear();
}
