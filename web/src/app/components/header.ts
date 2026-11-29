import { Component, ElementRef, HostListener, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideMenu, LucideX } from '@lucide/angular';
import { ContentService } from '../content.service';
import { AnchorScroll } from '../anchor-scroll';

@Component({
  selector: 'jo-header',
  imports: [LucideMenu, LucideX, RouterLink],
  template: `
    <header class="sticky top-0 z-50 bg-plum text-cream shadow-[0_1px_0_rgba(251,248,243,0.12)]">
      <div
        class="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 py-[22px] sm:px-8 lg:px-20"
      >
        <a routerLink="/" (click)="closeMenu()" class="flex items-center gap-3">
          <span
            class="flex h-[46px] w-[46px] items-center justify-center rounded-[10px] bg-terracotta font-display text-[19px] font-bold text-cream"
            >JO</span
          >
          <span
            class="font-display text-[17px] font-semibold leading-[1.15] text-cream sm:text-[18px]"
            >Joanna<br />Obrębska</span
          >
        </a>

        <nav class="hidden items-center gap-10 lg:flex" aria-label="Główna nawigacja">
          @for (item of navItems(); track item.href) {
            <a
              [routerLink]="item.href"
              [fragment]="item.fragment"
              (click)="onNav(item.fragment)"
              class="text-[16px] font-medium text-sand transition-colors hover:text-white"
              >{{ item.label }}</a
            >
          }
        </nav>

        <a
          [href]="bookingHref()"
          [attr.target]="bookingUrl() ? '_blank' : null"
          [attr.rel]="bookingUrl() ? 'noopener' : null"
          class="hidden rounded-full bg-terracotta px-6 py-3 text-[15px] font-semibold text-cream transition-colors hover:bg-terracotta-dark lg:inline-block"
        >
          Umów rozmowę
        </a>

        <button
          type="button"
          (click)="toggleMenu()"
          class="flex h-11 w-11 items-center justify-center rounded-lg text-cream transition-colors hover:bg-white/10 lg:hidden"
          [attr.aria-expanded]="menuOpen()"
          aria-label="Menu"
          aria-controls="mobile-nav"
        >
          @if (menuOpen()) {
            <svg lucideX [size]="24" [strokeWidth]="1.7"></svg>
          } @else {
            <svg lucideMenu [size]="24" [strokeWidth]="1.7"></svg>
          }
        </button>
      </div>

      @if (menuOpen()) {
        <nav
          id="mobile-nav"
          class="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain border-t border-white/15 bg-plum-deep shadow-[0_18px_40px_rgba(28,12,60,0.45)] lg:hidden"
          aria-label="Nawigacja mobilna"
        >
          <div class="mx-auto flex max-w-[1440px] flex-col gap-1 px-5 py-4 sm:px-8">
            @for (item of navItems(); track item.href) {
              <a
                [routerLink]="item.href"
                [fragment]="item.fragment"
                (click)="onNav(item.fragment)"
                class="rounded-lg px-3 py-3 text-[16px] font-medium text-sand transition-colors hover:bg-white/10 hover:text-white"
              >
                {{ item.label }}
              </a>
            }
            <a
              [href]="bookingHref()"
              [attr.target]="bookingUrl() ? '_blank' : null"
              [attr.rel]="bookingUrl() ? 'noopener' : null"
              (click)="closeMenu()"
              class="mt-2 flex min-h-[48px] items-center justify-center rounded-full bg-terracotta px-6 py-3 text-center text-[15px] font-semibold text-cream"
            >
              Umów rozmowę
            </a>
          </div>
        </nav>
      }
    </header>
  `,
})
export class Header {
  private readonly content = inject(ContentService);

  protected readonly navItems = this.content.navItems;
  protected readonly menuOpen = signal(false);
  protected readonly bookingUrl = computed(() => this.content.site()?.bookingUrl ?? null);
  protected readonly bookingHref = computed(() => this.content.site()?.bookingUrl ?? '/kontakt');

  private readonly router = inject(Router);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly anchors = inject(AnchorScroll);

  closeMenu(): void {
    if (!this.menuOpen()) return;
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }

  /** Escape closes the drawer — expected of any overlay. */
  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  /** A click outside the header closes it. */
  @HostListener('document:click', ['$event'])
  onDocumentClick(ev: MouseEvent): void {
    if (!this.menuOpen()) return;
    if (!this.host.nativeElement.contains(ev.target as Node)) this.closeMenu();
  }

  /** Rotating to landscape/desktop must not leave a lock on the page. */
  @HostListener('window:resize')
  onResize(): void {
    if (this.menuOpen() && window.innerWidth >= 1024) this.closeMenu();
  }

  /**
   * Router navigation changes the URL but the browser will not scroll to the
   * fragment on a pushState, and Angular's anchorScrolling ignores the header
   * offset — so scroll explicitly once the route has settled.
   */
  onNav(fragment?: string): void {
    this.closeMenu();
    if (!fragment) return;
    if (this.router.url === '/' || this.router.url.startsWith('/#')) {
      this.anchors.afterRender(fragment);
    } else {
      void this.router.navigate(['/'], { fragment }).then(() => this.anchors.afterRender(fragment));
    }
  }

  /**
   * The drawer floats above the page instead of pushing it down, so lock body
   * scroll while it is open — otherwise the page scrolls out from under the
   * menu and it reads as detached.
   */
  toggleMenu(): void {
    const next = !this.menuOpen();
    this.menuOpen.set(next);
    if (next) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }
}
