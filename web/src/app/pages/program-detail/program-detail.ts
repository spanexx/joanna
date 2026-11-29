import { Component, inject, computed } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { LucideArrowLeft, LucideArrowRight, LucideCheck } from '@lucide/angular';
import { ContentService, type Program } from '../../content.service';
import { ContactForm } from '../../components/contact-form';

@Component({
  selector: 'jo-program-detail',
  imports: [RouterLink, ContactForm, LucideArrowLeft, LucideArrowRight, LucideCheck],
  template: `
    @if (program(); as p) {
      <!-- HERO -->
      <section class="bg-plum">
        <div
          class="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-14 sm:px-8 lg:px-20 lg:py-20"
        >
          <a
            routerLink="/"
            fragment="oferta"
            class="inline-flex min-h-[44px] items-center gap-2 self-start text-[15px] font-semibold text-peach transition-colors hover:text-cream"
          >
            <svg lucideArrowLeft [size]="16" [strokeWidth]="1.9"></svg>Wszystkie programy
          </a>
          <p class="text-[13px] font-bold uppercase tracking-[0.14em] text-peach sm:text-[14px]">
            Program {{ p.n }}
          </p>
          <h1
            class="max-w-[820px] text-[32px] font-semibold leading-[1.12] text-cream sm:text-[42px] lg:text-[54px]"
          >
            {{ p.title }}
          </h1>
          <p
            class="max-w-[680px] font-display text-[19px] italic leading-[1.5] text-plum-soft sm:text-[22px]"
          >
            {{ p.tagline }}
          </p>
          <div class="mt-2 flex flex-wrap gap-3">
            @for (f of p.formats; track f) {
              <span class="rounded-full border border-cream/25 px-4 py-1.5 text-[14px] text-sand">{{
                f
              }}</span>
            }
          </div>
          <a
            [href]="bookingHref()"
            [attr.target]="bookingUrl() ? '_blank' : null"
            [attr.rel]="bookingUrl() ? 'noopener' : null"
            class="mt-4 inline-flex min-h-[56px] w-fit items-center gap-2 rounded-full bg-terracotta px-8 text-[16px] font-semibold text-cream transition-colors hover:bg-terracotta-dark"
          >
            Umów rozmowę o tym programie<svg lucideArrowRight [size]="17" [strokeWidth]="1.8"></svg>
          </a>
        </div>
      </section>

      <!-- INTRO + INCLUDES -->
      <section class="bg-cream">
        <div
          class="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:px-20 lg:py-[84px]"
        >
          <div class="flex flex-col gap-5">
            <h2 class="text-[26px] font-semibold leading-[1.2] text-plum sm:text-[32px]">
              O programie
            </h2>
            <p class="text-[17px] leading-[1.7] text-plum-body">{{ p.intro }}</p>

            <div class="mt-2 rounded-[16px] border-l-4 border-terracotta bg-white p-6 sm:p-7">
              <h3 class="text-[13px] font-bold uppercase tracking-[0.1em] text-terracotta">
                Efekt
              </h3>
              <p class="mt-2 text-[16px] leading-[1.65] text-plum sm:text-[17px]">
                {{ p.outcome }}
              </p>
            </div>
          </div>

          <div class="flex flex-col gap-5">
            <div>
              <h3 class="text-[13px] font-bold uppercase tracking-[0.1em] text-terracotta">
                Co zawiera
              </h3>
              <ul class="mt-4 flex flex-col gap-3">
                @for (inc of p.includes; track inc) {
                  <li class="flex items-start gap-3 text-[16px] leading-[1.6] text-plum-body">
                    <svg
                      lucideCheck
                      [size]="20"
                      [strokeWidth]="2"
                      class="mt-0.5 shrink-0 text-terracotta"
                    ></svg>
                    <span>{{ inc }}</span>
                  </li>
                }
              </ul>
            </div>

            <div class="mt-4">
              <h3 class="text-[13px] font-bold uppercase tracking-[0.1em] text-terracotta">
                Dla kogo
              </h3>
              <ul class="mt-4 flex flex-col gap-3">
                @for (f of p.forWho; track f) {
                  <li class="flex items-start gap-3 text-[16px] leading-[1.6] text-plum-body">
                    <span
                      class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-plum/40"
                      aria-hidden="true"
                    ></span>
                    <span>{{ f }}</span>
                  </li>
                }
              </ul>
            </div>

            <p class="mt-4 rounded-xl bg-plum/6 px-5 py-4 text-[15px] text-plum-body">
              <span class="font-semibold text-plum">Czas trwania:</span> {{ p.duration }}
            </p>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section id="zapytanie" class="scroll-mt-[var(--anchor-offset)] bg-cream">
        <div
          class="mx-auto flex max-w-[1440px] flex-col items-center gap-7 px-5 pb-20 sm:px-8 lg:px-20"
        >
          <h2
            class="max-w-[620px] text-center text-[26px] font-semibold leading-[1.2] text-plum sm:text-[34px]"
          >
            interested? Napisz — odpowiem, czy ten program pasuje do Twojej sytuacji.
          </h2>
          <jo-contact-form />
        </div>
      </section>
    } @else {
      <div class="flex min-h-[60vh] items-center justify-center bg-cream px-5">
        <div class="flex flex-col items-center gap-5 text-center">
          <h1 class="text-[28px] font-semibold text-plum sm:text-[34px]">
            Nie znaleziono tego programu
          </h1>
          <a
            routerLink="/"
            fragment="oferta"
            class="rounded-full bg-terracotta px-8 py-4 text-[16px] font-semibold text-cream"
          >
            Wróć do oferty
          </a>
        </div>
      </div>
    }
  `,
})
export class ProgramDetail {
  private readonly content = inject(ContentService);
  private readonly route = inject(ActivatedRoute);

  protected readonly bookingUrl = computed(() => this.content.site()?.bookingUrl ?? null);
  protected readonly bookingHref = computed(() => this.content.site()?.bookingUrl ?? '#zapytanie');

  private readonly slug = toSignal(this.route.paramMap.pipe(map((pm) => pm.get('slug'))));

  /**
   * Resolved from two sources that arrive at different times: the route slug
   * (immediately) and the content (after its fetch). A toSignal on paramMap
   * alone would evaluate the lookup once — before content exists on a fresh
   * deep link — and then never re-run, showing "not found" for a real program.
   */
  protected readonly program = computed(() =>
    this.content.programs().find((p: Program) => p.slug === this.slug()),
  );
}
