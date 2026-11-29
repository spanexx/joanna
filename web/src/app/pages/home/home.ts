import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideArrowRight,
  LucideCalendarCheck,
  LucideClock,
  LucideQuote,
  LucideSparkles,
  LucideUsers,
} from '@lucide/angular';
import { ContentService } from '../../content.service';
import { ContactForm } from '../../components/contact-form';

@Component({
  selector: 'jo-home',
  imports: [
    RouterLink,
    ContactForm,
    LucideArrowRight,
    LucideCalendarCheck,
    LucideClock,
    LucideSparkles,
    LucideUsers,
    LucideQuote,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly content = inject(ContentService);

  protected readonly site = this.content.site;
  protected readonly hero = this.content.hero;
  protected readonly programs = this.content.programs;
  protected readonly projects = this.content.projects;
  protected readonly testimonials = this.content.testimonials;

  protected readonly bookingUrl = computed(() => this.content.site()?.bookingUrl ?? null);
  protected readonly bookingHref = computed(() => this.content.site()?.bookingUrl ?? '/kontakt');
  protected readonly bookingDuration = computed(() => this.content.site()?.bookingDuration ?? '');
  protected readonly bookingNote = computed(() => this.content.site()?.bookingNote ?? '');

  protected readonly testimonialIndex = signal(0);

  /**
   * The active testimonial, or undefined while content is still loading.
   * Index is clamped so the carousel can never point past the end of the
   * array (e.g. Joanna removes a testimonial while a visitor has one
   * selected) — that previously threw on every render.
   */
  protected readonly currentTestimonial = computed(() => {
    const list = this.testimonials();
    if (!list.length) return undefined;
    const i = Math.min(this.testimonialIndex(), list.length - 1);
    return list[i];
  });

  protected readonly stats = [
    { big: '15+', label: 'lat w Learning & Development' },
    { big: '6', label: 'certyfikacji: MTQ48, Extended DISC, Facilitation Foundation' },
  ];
}
