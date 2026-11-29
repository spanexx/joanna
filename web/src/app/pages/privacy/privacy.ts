import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContentService } from '../../content.service';

/** TODO(Victor): podmień treść na właściwy, prawnie reviewed dokument.
    Poniższy szkic NIE jest poradą prawną — to szablon do weryfikacji. */
@Component({
  selector: 'jo-privacy',
  imports: [RouterLink],
  template: `
    <div class="mx-auto flex max-w-[760px] flex-col gap-6 px-5 py-16 sm:px-8 lg:py-[84px]">
      <p class="text-[13px] font-bold uppercase tracking-[0.14em] text-terracotta">Dokumenty</p>
      <h1 class="text-[30px] font-semibold leading-[1.15] text-plum sm:text-[40px]">
        Polityka prywatności
      </h1>
      <p class="text-[15px] leading-relaxed text-plum/70">Ostatnia aktualizacja: styczeń 2026</p>

      <div class="flex items-start gap-3 rounded-xl border border-terracotta/40 bg-white p-5">
        <p class="text-[15px] leading-relaxed text-plum">
          <span class="font-semibold">TODO:</span> poniższy tekst jest szkicem do weryfikacji
          prawnej. Przed publikacją warto, żeby przeglądnięła go osoba kompetentna w RODO — w
          szczególności sekcję o retencji danych i podstawie przetwarzania.
        </p>
      </div>

      <div class="flex flex-col gap-4 text-[16px] leading-[1.7] text-plum-body">
        <h2 class="text-[20px] font-semibold text-plum">1. Administrator danych</h2>
        <p>
          Administratorem danych osobowych jest Joanna Obrębska, prowadząca działalność pod adresem
          e-mail: {{ email() }}.
        </p>

        <h2 class="text-[20px] font-semibold text-plum">2. Jakie dane zbieram</h2>
        <p>
          W formularzu kontaktowym zbieram: imię i nazwisko, adres e-mail, temat rozmowy oraz treść
          wiadomości. Nie zbieram danych wrażliwych i nie proszę o nie w formularzu.
        </p>

        <h2 class="text-[20px] font-semibold text-plum">3. Cel i podstawa przetwarzania</h2>
        <p>
          Dane przetwarzam w celu udzielenia odpowiedzi na zapytanie i przygotowania propozycji
          współpracy. Podstawą jest Twoja zgoda (art. 6 ust. 1 lit. a RODO) oraz czynności przed
          zawarciem umowy (art. 6 ust. 1 lit. b RODO).
        </p>

        <h2 class="text-[20px] font-semibold text-plum">4. Retencja</h2>
        <p>
          Dane z zapytania przechowuję maksymalnie 12 miesięcy od zakończenia korespondencji, a
          następnie je usuwam.
        </p>

        <h2 class="text-[20px] font-semibold text-plum">5. Odbiorcy danych</h2>
        <p>
          Dane mogą być przetwarzane przez dostawcę hostingu i dostawcę usług e-mail, z którymi
          zawieram umowy powierzenia przetwarzania. Nie sprzedaję danych i nie przekazuję ich poza
          UE.
        </p>

        <h2 class="text-[20px] font-semibold text-plum">6. Twoje prawa</h2>
        <p>
          Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia
          przetwarzania oraz wniesienia sprzeciwu, a także prawo do złożenia skargi do Prezesa UODO.
          Wystarczy wiadomość na adres {{ email() }}.
        </p>

        <h2 class="text-[20px] font-semibold text-plum">7. Pliki cookies</h2>
        <p>
          Strona nie używa własnych plików cookies. Korzystam z zewnętrznej usługi statystycznej —
          jej zakres opisuję w pierwszym odwiedzeniu.
        </p>
      </div>

      <a
        routerLink="/"
        class="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-terracotta hover:underline"
      >
        ← Wróć na stronę główną
      </a>
    </div>
  `,
})
export class Privacy {
  private readonly content = inject(ContentService);

  protected readonly email = computed(() => this.content.site()?.contactEmail ?? '');
}
