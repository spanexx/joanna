import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

/**
 * Loads all site content from JSON files under /content/.
 *
 * Why runtime loading rather than importing TypeScript constants:
 * this is the layer an admin UI (WordPress, Decap/Sveltia, or anything else)
 * can actually write to. The owner edits a JSON field, the file lands in
 * public/content/, and the next page load picks it up — no rebuild, no
 * developer, no deploy step. A build-time import would put the content back
 * behind `npm run build`, which is exactly what we are trying to remove.
 *
 * Types are declared here and nowhere else, so the JSON files are the single
 * source of truth for values and this file is the contract.
 */

export interface SiteConfig {
  bookingUrl: string | null;
  bookingDuration: string;
  bookingNote: string;
  contactEmail: string;
  linkedin: string;
  formEndpoint: string | null;
}

export interface HeroContent {
  eyebrow: string;
  titleLines: string[];
  /** Index in titleLines from which the line renders italic + peach. */
  titleAccentFrom: number;
  summary: string;
  intro: string;
  photo: string;
  photoAlt: string;
  photoCaption: string;
  ctaPrimary: string;
  ctaSecondary: string;
  trustLead: string;
  trustItems: string[];
  contactHeading: string;
  contactIntro: string;
}

export interface Program {
  slug: string;
  n: string;
  title: string;
  card: string;
  icon: 'clock' | 'sparkles' | 'users';
  featured: boolean;
  tagline: string;
  intro: string;
  includes: string[];
  outcome: string;
  forWho: string[];
  formats: string[];
  duration: string;
}

export interface Project {
  title: string;
  body: string;
  /** null → renders a visible TODO instead of an invented number. */
  metric: string | null;
  /** true while the figure is illustrative sample data awaiting real numbers. */
  isSample: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  initials: string;
  photo: string | null;
  /** true while the quote is sample copy, not a real client statement. */
  isPlaceholder: boolean;
}

export interface NavItem {
  href: string;
  fragment?: string;
  label: string;
}

@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly http = inject(HttpClient);

  /**
   * Base path for content files. Relative (not "/content/...") so it works
   * unchanged whether the site is served from a domain root or a subpath
   * like GitHub Pages' /joanna/.
   */
  private readonly base = 'content/';

  readonly site = signal<SiteConfig | null>(null);
  readonly hero = signal<HeroContent | null>(null);
  readonly programs = signal<Program[]>([]);
  readonly projects = signal<Project[]>([]);
  readonly testimonials = signal<Testimonial[]>([]);
  readonly navItems = signal<NavItem[]>([]);

  private loaded: Promise<void> | null = null;

  /** Idempotent: safe to call from several components at once. */
  load(): Promise<void> {
    this.loaded ??= this.fetchAll();
    return this.loaded;
  }

  private async fetchAll(): Promise<void> {
    const [site, hero, programs, projects, testimonials, nav] = await Promise.all([
      this.get<SiteConfig>('site.json'),
      this.get<HeroContent>('hero.json'),
      this.get<Program[]>('programs.json'),
      this.get<Project[]>('projects.json'),
      this.get<Testimonial[]>('testimonials.json'),
      this.get<NavItem[]>('nav.json'),
    ]);

    this.site.set(site);
    this.hero.set(hero);
    this.programs.set(programs);
    this.projects.set(projects);
    this.testimonials.set(testimonials);
    this.navItems.set(nav);
  }

  private async get<T>(file: string): Promise<T> {
    const url = `${this.base}${file}?v=${Date.now()}`;
    try {
      return await firstValueFrom(this.http.get<T>(url));
    } catch (err) {
      // A missing content file must be loud, not silently blank: an empty
      // testimonial list reads as "she has no clients", which is a lie.
      throw new Error(
        `Content file "${file}" could not be loaded. ` +
          `Check it exists in web/public/content/ and is valid JSON. ` +
          `Cause: ${(err as Error)?.message ?? err}`,
      );
    }
  }
}
