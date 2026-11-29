import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { App } from './app';
import { routes } from './app.routes';
import { ContentService } from './content.service';

/**
 * Shell-level tests. App only renders <router-outlet />, so we assert the
 * routing wiring itself. Page-level rendering is covered by verify.js (e2e).
 *
 * ContentService is replaced by a stub holding the same signals: the real
 * service fetches /content/*.json, which jsdom cannot serve — letting it run
 * here only produces failed requests and unhandled rejections.
 */
describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
        {
          provide: ContentService,
          useValue: {
            load: () => Promise.resolve(),
            site: signal(null),
            hero: signal(null),
            programs: signal([]),
            projects: signal([]),
            testimonials: signal([]),
            navItems: signal([]),
          },
        },
      ],
    }).compileComponents();
  });

  it('creates the shell', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders a router outlet', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('router-outlet')).toBeTruthy();
  });
});
