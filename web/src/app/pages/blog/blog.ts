import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight } from '@lucide/angular';
import { ContentService } from '../../content.service';

@Component({
  selector: 'jo-blog',
  imports: [RouterLink, LucideArrowRight],
  template: `
    <section class="bg-cream">
      <div
        class="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-16 sm:px-8 lg:px-20 lg:py-[84px]"
      >
        <p class="text-[13px] font-bold uppercase tracking-[0.14em] text-terracotta sm:text-[14px]">
          Blog
        </p>
        <h1
          class="max-w-[760px] text-[32px] font-semibold leading-[1.15] text-plum sm:text-[42px] lg:text-[50px]"
        >
          Myśli o odporności psychicznej, przywództwie i pracy zespołowej.
        </h1>
        <p class="max-w-[640px] text-[17px] leading-[1.6] text-plum-body sm:text-[19px]">
          Praktyczne wnioski z pracy z liderami, menedżerami i zespołami — o tym, co naprawdę buduje
          odporność w codziennej pracy.
        </p>

        <div
          class="mt-4 flex items-start gap-3 rounded-xl border border-dashed border-plum/30 bg-white p-5"
        >
          <p class="text-[15px] leading-relaxed text-plum-body">
            <span class="font-semibold text-plum">Pierwsze wpisy już wkrótce.</span> Pracuję nad
            materiałami o odporności psychicznej i przywództwie. Jeśli chcesz dostać je jako
            pierwszy — napisz do mnie:
            <a
              [href]="'mailto:' + email()"
              class="inline-flex min-h-[44px] items-center font-semibold text-terracotta hover:underline"
              >{{ email() }}</a
            >
          </p>
        </div>

        <a
          routerLink="/"
          fragment="kontakt"
          class="mt-4 inline-flex min-h-[56px] items-center gap-2 self-start rounded-full bg-terracotta px-8 text-[16px] font-semibold text-cream transition-colors hover:bg-terracotta-dark"
        >
          Skontaktuj się<svg lucideArrowRight [size]="17" [strokeWidth]="1.8"></svg>
        </a>
      </div>
    </section>
  `,
})
export class Blog {
  private readonly content = inject(ContentService);

  protected readonly email = computed(() => this.content.site()?.contactEmail ?? '');
}
