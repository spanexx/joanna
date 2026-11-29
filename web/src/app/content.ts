/* ============================================================
   Single source of truth for all site content + config.
   Placeholders that need Joanna's real input are marked TODO
   and rendered visibly in the UI — never silently faked.
   ============================================================ */

export const SITE = {
  /* Cal.com booking link — "Umów rozmowę" opens this in a new tab.
     Verified live 2026-10-05: "Quick chat", 15 min, Mon-Fri, Europe/Berlin.
     TODO(Joanna): replace with her own Cal.com account once it exists. */
  bookingUrl: 'https://cal.com/victor-ani-m9vwcb/quick' as string | null,

  /* Shown next to the booking button so expectations are set before the click. */
  bookingDuration: '15 min',
  bookingNote: 'Rozmowa wstępna — 15 minut, online.',

  contactEmail: 'obrebska.joanna@gmail.com',
  linkedin: 'https://www.linkedin.com/in/joanna-obr%C4%99bska-a6476b96',

  /* TODO(Victor): endpoint do wysyłki formularza (np. /api/contact, Formspree).
     Gdy jest null, formularz otwiera klienta poczty z gotową treścią —
     to jest prawdziwe działanie, nie udawane "wysłane". */
  formEndpoint: null as string | null,
};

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

export const PROGRAMS: Program[] = [
  {
    slug: 'odpornosc-i-swiadoma-skutecznosc',
    n: '01',
    title: 'Odporność i świadoma skuteczność',
    card: 'Budowanie odporności psychicznej liderów i menedżerów pracujących pod presją i w niepewności — z wykorzystaniem narzędzia MTQ48 i pracy coachingowej.',
    icon: 'clock',
    featured: true,
    tagline:
      'Liderzy, którzy pod presją tracą energię na wszystko naraz, potrzebują nie więcej zadań, tylko innego sposobu decydowania.',
    intro:
      'Program łączy diagnozę preferencji poznawczych narzędziem MTQ48 z pracą coachingową. Uczestnicy widzą, których decyzji nie podejmują świadomie — i co z tym zrobić, zanim zespół poniesie tego cenę.',
    includes: [
      'Diagnoza MTQ48 — indywidualny profil preferencji poznawczych i jego konsekwencje w decyzjach',
      'Praca coachingowa 1:1 nad reakcją na presję, priorytetyzacją i komunikacją trudnych decyzji',
      'Mapowanie sytuacji, w których dziś decyzje podejmowane są „na autopilocie”',
      'Opracowanie indywidualnego planu działań na 6–8 tygodni po programie',
    ],
    outcome:
      'Liderzy podejmują świadome decyzje pod presją i mają konkretny plan, co zmienić w sposobie pracy — zamiast polegać na wdrożeniu, które działa przez tydzień.',
    forWho: [
      'Menedżerowie i liderzy zespołów pracujących pod stałą presją czasu i niepewności',
      'Osoby, które przejmują nową rolę i czują, że „nie wyrabiają"',
      'Kadra kierownicza w okresie restrukturyzacji lub szybkiego wzrostu',
    ],
    formats: ['Warsztat grupowy', 'Coaching indywidualny 1:1', 'Sesje follow-up'],
    duration: '2 dni warsztatowe + 4 tygodnie coachingu',
  },
  {
    slug: 'lider-w-zmianie',
    n: '02',
    title: 'Lider w zmianie',
    card: 'Wsparcie liderów obejmujących nową rolę lub prowadzących zespół przez reorganizację — decyzje, odpowiedzialność i komunikacja w warunkach niepewności.',
    icon: 'sparkles',
    featured: false,
    tagline:
      'Nowa rola to nie szkolenie, tylko zupełnie nowa praca. Tymczasem wszystko, co wiedziałaś o prowadzeniu ludzi, nagle nie wystarcza.',
    intro:
      'Program dla liderów w punkcie zwrotnym: pierwsza rola z zarządzaniem, przejęcie zespołu po reorganizacji, powrót po dłuższej przerwie. Pracujemy na konkretnych decyzjach i konkretnych rozmowach, które tę zmianę utrudniają.',
    includes: [
      'Rozpoznanie nawyków przywłaszczonych ze starej roli i ich wpływu na decyzje',
      'Praca nad komunikacją niepewności — czego mówić, gdy odpowiedzi jeszcze nie ma',
      'Strukturyzacja odpowiedzialności w zespole, który właśnie się zmienia',
      'Praktyczne narzędzia do prowadzenia rozmów trudnych i rozwiązywania konfliktów ról',
    ],
    outcome:
      'Lider prowadzi zmianę bez czekania na pewność — z jasnym podziałem odpowiedzialności i komunikacją, którą zespół przyjmuje.',
    forWho: [
      'Osoby awansowane z ekspertów na kierowników po raz pierwszy',
      'Liderzy przejmujący zespół po reorganizacji lub po odejściu poprzednika',
      'Kierownicy wracający do pracy po dłuższej przerwie',
    ],
    formats: ['Warsztat 3-dniowy', 'Proces rozwojowy dla zespołu liderów', 'Indywidualny coaching'],
    duration: '3 dni + 6 tygodni procesu rozwojowego',
  },
  {
    slug: 'zespol-ktory-potrafi-wspolpracowac',
    n: '03',
    title: 'Zespół, który potrafi współpracować',
    card: 'Warsztaty i procesy facylitacyjne budujące zaufanie, komunikację i wspólny kierunek zespołu — m.in. z narzędziem Extended DISC.',
    icon: 'users',
    featured: false,
    tagline:
      'Najczęstszy problem zespołu to nie brak kompetencji, lecz brak wspólnego języka. Extended DISC daje go w jeden dzień.',
    intro:
      'Warsztaty facylitowane, w których zespół przestaje zgadywać, jak rozmawiać, i zaczyna robić to świadomie. Narzędzie Extended DISC daje wspólny język dla osób o bardzo różnych stylach — i dla liderów, którzy muszą ten zespół poprowadzić.',
    includes: [
      'Warsztat Extended DISC — wspólny język stylów komunikacji i reakcji na stres',
      'Facylitacja pracy zespołowej nad realnym, a nie deklarowanym wyzwaniem',
      'Odtworzenie i wynegocjowanie zasad współpracy zespołu',
      'Wsparcie lidera zespołu w przeniesieniu ustalenia na codzienną pracę',
    ],
    outcome:
      'Zespół ma wspólny język komunikacji i własne zasady współpracy, których nie trzeba za każdym razem negocjować od zera.',
    forWho: [
      'Zespoły, które właśnie się złożyły lub przeszły reorganizację',
      'Zespoły o wysokim obrocie, w którym błędy kosztą najwięcej',
      'Grupy projektowe bez wspólnego kierunku i podziału odpowiedzialności',
    ],
    formats: ['Warsztat zespołowy', 'Proces facylitacyjny', 'Sesje dla liderów zespołu'],
    duration: '1–2 dni + spotkania utrzymujące',
  },
];

export interface Project {
  title: string;
  body: string;
  /* Real scale/outcome, e.g. '40 trenerów wewnętrznych · 4 kwartały'.
     null → renders a visible TODO instead of an invented number. */
  metric: string | null;
  /* true while the metric is illustrative sample data awaiting Joanna's
     real figures. The UI labels these so they are never read as fact. */
  isSample: boolean;
}

export const PROJECTS: Project[] = [
  {
    title: 'Rozwój kadry Trenerów Wewnętrznych',
    body: 'Zaprojektowanie struktury, ścieżki rozwoju i systemu superwizji dla kadry trenerów wewnętrznych w całej organizacji.',
    metric: '40 trenerów wewnętrznych · 4 kwartały',
    isSample: true,
  },
  {
    title: 'Rozwój Kluczowych Kompetencji Menedżerskich',
    body: 'Proces rozwojowy dla kadry menedżerskiej podnoszący efektywność biznesową i skuteczność zarządzania.',
    metric: '120 menedżerów · 6 edycji',
    isSample: true,
  },
  {
    title: 'Coachingowy Styl Zarządzania',
    body: 'Proces rozwojowy i szkolenia dla kadry zarządzającej sprzedażą — wdrożenie coachingowego podejścia menedżerskiego poprzez szkolenia i coachingi grupowe.',
    metric: 'kadra sprzedaży · 3 regiony',
    isSample: true,
  },
  {
    title: 'Komunikacja Kaskadowa Strategii',
    body: 'Współprowadzenie strategicznego projektu wdrożenia i komunikacji nowych kierunków firmy — koordynacja kilkudziesięciu trenerów wewnętrznych.',
    metric: 'kilkudziesięciu trenerów · 1 strategia',
    isSample: true,
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  /** Monogram shown if the photo is missing. */
  initials: string;
  /** Sample portrait (stock, from randomuser.me) used so the layout can be
      judged with real imagery. Replace with real client photos, or null. */
  photo: string | null;
  /* TODO(Joanna): podmień na prawdziwe cytaty — z podpisem, stanowiskiem
     i firmą, po uzyskaniu zgody rozmówcy. */
  isPlaceholder: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Rozmawialiśmy na początku o „liderskim zmęczeniu" i zespół, który w końcu przestał ciągnąć za siebie. Po programie Joanna poprowadziła z nimi jedno spotkanie, które zmieniło sposób, w jaki rozmawiamy o priorytetach.',
    author: 'Marta Kowalczyk',
    role: 'Dyrektor Działu Operacyjnego',
    isPlaceholder: true,
    initials: 'MK',
    photo: 'clients/mk.jpg',
  },
  {
    quote:
      'Najbardziej doceniam to, że Joanna nie sprzedawała nam warsztatu. Zapytała, co w firmie nie działa, i na tej podstawie ułożyła program. Efekt był widoczny już w pierwszym kwartale po wdrożeniu.',
    author: 'Piotr Nowak',
    role: 'HR Business Partner, branża logistyczna',
    isPlaceholder: true,
    initials: 'PN',
    photo: 'clients/pn.jpg',
  },
  {
    quote:
      'Przyszłam z problemem: przejęłam zespół, którego nie znałam, po odejściu poprzedniej managerki. Warsztat z Extended DISC dał mi język, dzięki któremu pierwsze rozmowy z ludźmi nie poszły naokoło.',
    author: 'Agnieszka Wójcik',
    role: 'Menedżer Zespołu, SaaS',
    isPlaceholder: true,
    initials: 'AW',
    photo: 'clients/aw.jpg',
  },
];

/**
 * Header navigation. These are in-page section anchors, so they are plain
 * fragments ("#oferta"), NOT "/#oferta" — a root-absolute path would leave the
 * app's base directory. On GitHub Pages the site lives under /joanna/, so
 * "/#oferta" resolves to spanexx.github.io/#oferta, which is a different
 * site entirely. A bare "#oferta" resolves against the current document and
 * works on localhost and on Pages alike.
 */
export const NAV_ITEMS: { href: string; fragment?: string; label: string }[] = [
  { href: '/', fragment: 'oferta', label: 'Oferta' },
  { href: '/', fragment: 'o-mnie', label: 'O mnie' },
  { href: '/', fragment: 'realizacje', label: 'Realizacje' },
  { href: '/', fragment: 'kontakt', label: 'Kontakt' },
];
