import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ContactForm } from './contact-form';
import { ContentService, type SiteConfig } from '../content.service';

/** Reach the component's protected members from the test without weakening prod types. */
interface FormApi {
  form: {
    invalid: boolean;
    markAllAsTouched(): void;
    controls: Record<string, { value: string; setValue(v: string): void }>;
  };
  status(): 'idle' | 'sending' | 'sent' | 'failed';
  submit(): Promise<void>;
}

const api = (fixture: { componentInstance: unknown }): FormApi =>
  fixture.componentInstance as unknown as FormApi;

/**
 * The component now reads site config from ContentService, whose real values
 * live in public/content/site.json — not reachable from jsdom. Tests feed the
 * service's signal directly, which is also what the app does at runtime.
 */
const SITE: SiteConfig = {
  bookingUrl: null,
  bookingDuration: '15 min',
  bookingNote: 'Rozmowa wstępna — 15 minut, online.',
  contactEmail: 'obrebska.joanna@gmail.com',
  linkedin: 'https://www.linkedin.com/in/joanna-obr%C4%99bska-a6476b96',
  formEndpoint: null,
};

describe('ContactForm', () => {
  async function setup() {
    await TestBed.configureTestingModule({
      // The template renders a routerLink, which injects ActivatedRoute.
      // HttpClient providers satisfy ContentService's constructor; no request
      // is ever made because load() is not called here.
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
      imports: [ContactForm],
    }).compileComponents();
    TestBed.inject(ContentService).site.set(SITE);
    const fixture = TestBed.createComponent(ContactForm);
    fixture.detectChanges();
    return fixture;
  }

  it('starts empty and idle', async () => {
    const c = api(await setup());
    expect(c.form.controls['name']!.value).toBe('');
    expect(c.form.controls['email']!.value).toBe('');
    expect(c.status()).toBe('idle');
  });

  it('refuses to submit an empty form and never claims success', async () => {
    const c = api(await setup());
    await c.submit();
    expect(c.form.invalid).toBe(true);
    expect(c.status()).toBe('idle');
  });

  it('treats a malformed email as invalid', async () => {
    const c = api(await setup());
    c.form.controls['name']!.setValue('Jan Kowalski');
    c.form.controls['email']!.setValue('niepoprawny');
    await c.submit();
    expect(c.form.invalid).toBe(true);
  });

  it('reports failure — not success — when the endpoint errors', async () => {
    const c = api(await setup());
    c.form.controls['name']!.setValue('Jan Kowalski');
    c.form.controls['email']!.setValue('jan@firma.pl');

    // Force the network path, then make fetch reject.
    const content = TestBed.inject(ContentService);
    content.site.set({ ...SITE, formEndpoint: 'https://example.invalid/contact' });
    const realFetch = globalThis.fetch;
    globalThis.fetch = (() => Promise.reject(new Error('network down'))) as typeof fetch;

    try {
      await c.submit();
    } finally {
      globalThis.fetch = realFetch;
    }

    expect(c.status()).toBe('failed');
  });
});
