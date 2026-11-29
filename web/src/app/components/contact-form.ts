import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  LucideCalendarCheck,
  LucideCheck,
  LucideCircleAlert,
  LucideLink,
  LucideSend,
} from '@lucide/angular';
import { ContentService } from '../content.service';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

/**
 * Contact form — the site's only real conversion path.
 *
 * Behaviour is honest by construction:
 *  - if site.json formEndpoint is set, it POSTs there and reports the real result;
 *  - if it is null it builds a prefilled mailto: and opens the user's client.
 * It never displays "wysłane" without an actual successful request.
 */
@Component({
  selector: 'jo-contact-form',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    LucideCalendarCheck,
    LucideCheck,
    LucideCircleAlert,
    LucideLink,
    LucideSend,
  ],
  template: `
    <div class="mx-auto w-full min-w-0 max-w-[560px]">
      <form class="flex flex-col gap-4" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <div class="flex flex-col gap-1.5">
          <label
            for="cf-name"
            class="text-[13px] font-semibold tracking-[0.04em] text-plum uppercase"
            >Imię i nazwisko</label
          >
          <input
            id="cf-name"
            type="text"
            formControlName="name"
            autocomplete="name"
            placeholder="Jan Kowalski"
            class="min-h-[52px] rounded-xl border border-plum/40 bg-white px-4 text-[16px] text-plum placeholder:text-plum/35 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
          />
          @if (showError('name')) {
            <p class="text-[13px] text-terracotta">Podaj imię i nazwisko.</p>
          }
        </div>

        <div class="flex flex-col gap-1.5">
          <label
            for="cf-email"
            class="text-[13px] font-semibold tracking-[0.04em] text-plum uppercase"
            >E-mail służbowy</label
          >
          <input
            id="cf-email"
            type="email"
            formControlName="email"
            autocomplete="email"
            placeholder="jan@firma.pl"
            class="min-h-[52px] rounded-xl border border-plum/40 bg-white px-4 text-[16px] text-plum placeholder:text-plum/35 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
          />
          @if (showError('email')) {
            <p class="text-[13px] text-terracotta">Podaj poprawny adres e-mail.</p>
          }
        </div>

        <div class="flex flex-col gap-1.5">
          <label
            for="cf-topic"
            class="text-[13px] font-semibold tracking-[0.04em] text-plum uppercase"
            >Czego dotyczy rozmowa?</label
          >
          <select
            id="cf-topic"
            formControlName="topic"
            class="min-h-[52px] rounded-xl border border-plum/40 bg-white px-4 text-[16px] text-plum focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
          >
            @for (t of topics; track t) {
              <option [value]="t">{{ t }}</option>
            }
          </select>
        </div>

        <div class="flex flex-col gap-1.5">
          <label
            for="cf-msg"
            class="text-[13px] font-semibold tracking-[0.04em] text-plum uppercase"
            >Kilka słów o potrzebie</label
          >
          <textarea
            id="cf-msg"
            formControlName="message"
            rows="4"
            placeholder="Krótko: zespół 12 osób, trudna decyzja do podjęcia w Q3, szukamy wsparcia przywódczego…"
            class="rounded-xl border border-plum/40 bg-white px-4 py-3 text-[16px] text-plum placeholder:text-plum/35 focus:border-terracotta focus:outline-none focus:ring-2 focus:ring-terracotta/25"
          ></textarea>
        </div>

        <button
          type="submit"
          [disabled]="status() === 'sending'"
          class="mt-1 flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-terracotta px-8 text-[16px] font-semibold text-cream transition-colors hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          @if (status() === 'sending') {
            Wysyłanie…
          } @else {
            <svg lucideSend [size]="18" [strokeWidth]="1.8"></svg> Wyślij i umów rozmowę
          }
        </button>

        <p class="text-[13px] leading-relaxed text-plum/55">
          Odpowiadam w ciągu 2 dni roboczych. Twoje dane wykorzystam wyłącznie do odpowiedzi na tę
          wiadomość — zob.
          <a
            routerLink="polityka-prywatnosci"
            class="inline-flex min-h-[44px] items-center underline underline-offset-2 hover:text-terracotta"
            >politykę prywatności</a
          >.
        </p>
      </form>

      @if (status() === 'sent') {
        <div
          role="status"
          class="mt-5 flex items-start gap-3 rounded-xl border border-plum/15 bg-white p-4"
        >
          <svg
            lucideCheck
            [size]="22"
            [strokeWidth]="1.9"
            class="mt-0.5 shrink-0 text-terracotta"
          ></svg>
          <p class="text-[15px] leading-relaxed text-plum">{{ confirmation() }}</p>
        </div>
      }

      @if (status() === 'failed') {
        <div
          role="alert"
          class="mt-5 flex items-start gap-3 rounded-xl border border-terracotta/40 bg-white p-4"
        >
          <svg
            lucideCircleAlert
            [size]="22"
            [strokeWidth]="1.9"
            class="mt-0.5 shrink-0 text-terracotta"
          ></svg>
          <div class="text-[15px] leading-relaxed text-plum">
            <p>Nie udało się wysłać formularza. Napisz bezpośrednio:</p>
            <a
              [href]="'mailto:' + contactEmail()"
              class="mt-2 inline-flex items-center gap-2 font-semibold text-terracotta hover:underline"
            >
              <svg lucideLink [size]="16" [strokeWidth]="1.8"></svg>{{ contactEmail() }}
            </a>
          </div>
        </div>
      }

      @if (bookingUrl()) {
        <a
          [href]="bookingHref()"
          target="_blank"
          rel="noopener"
          class="mt-6 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-full bg-plum px-8 text-[16px] font-semibold text-cream transition-colors hover:bg-plum-deep"
        >
          <svg lucideCalendarCheck [size]="18" [strokeWidth]="1.8"></svg>
          Umów rozmowę — {{ bookingDuration() }}
        </a>
        <p class="mt-3 text-center text-[14px] text-plum-body">
          Najszybsza droga — wybierz termin w kalendarzu, bez pisania wiadomości.
        </p>
      }

      <div class="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <a
          [href]="'mailto:' + contactEmail()"
          class="inline-flex min-h-[44px] items-center text-[15px] font-medium text-plum underline underline-offset-4 hover:text-terracotta"
        >
          Napisz e-mail
        </a>
        <a
          [href]="linkedin()"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-plum underline underline-offset-4 hover:text-terracotta"
        >
          <svg lucideLink [size]="16" [strokeWidth]="1.8"></svg>LinkedIn
        </a>
      </div>
    </div>
  `,
})
export class ContactForm {
  private readonly content = inject(ContentService);
  private readonly fb = inject(FormBuilder);

  protected readonly contactEmail = computed(() => this.content.site()?.contactEmail ?? '');
  protected readonly bookingUrl = computed(() => this.content.site()?.bookingUrl ?? null);
  protected readonly bookingHref = computed(() => this.content.site()?.bookingUrl ?? '');
  protected readonly bookingDuration = computed(() => this.content.site()?.bookingDuration ?? '');
  protected readonly linkedin = computed(() => this.content.site()?.linkedin ?? '');
  protected readonly topics = [
    'Program rozwojowy dla zespołu',
    'Coaching dla liderów',
    'Warsztat Extended DISC',
    'Facylitacja / warsztat',
    'Coś innego',
  ];

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    topic: [this.topics[0]],
    message: [''],
  });

  protected readonly status = signal<Status>('idle');
  protected readonly confirmation = signal('');

  protected showError(control: 'name' | 'email'): boolean {
    const c = this.form.controls[control];
    return c.invalid && (c.touched || c.dirty);
  }

  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, email, topic, message } = this.form.getRawValue();
    const subject = `${topic} — ${name}`;
    const body = `Imię i nazwisko: ${name}\nE-mail: ${email}\nTemat: ${topic}\n\n${message || '(brak dodatkowych informacji)'}`;

    /* No endpoint configured: hand off to the real mail client rather than
       pretending the message was delivered. */
    const cfg = this.content.site();
    const endpoint = cfg?.formEndpoint ?? null;
    const toAddress = cfg?.contactEmail ?? '';

    if (!endpoint) {
      window.location.href = `mailto:${toAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      this.confirmation.set(
        'Otworzyłem Twój program pocztowy z gotową wiadomością. Jeśli nic się nie stało, napisz proszę bezpośrednio na ' +
          toAddress,
      );
      this.status.set('sent');
      return;
    }

    this.status.set('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, topic, message }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.status.set('sent');
      this.confirmation.set('Dziękuję — wiadomość dotarła. Odpowiadam w ciągu 2 dni roboczych.');
      this.form.reset({ name: '', email: '', topic: this.topics[0], message: '' });
    } catch {
      this.status.set('failed');
    }
  }
}
