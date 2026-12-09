/* Monikadr – ustawienia strony.
 *
 * FORM_ENDPOINT – adres zewnętrznej usługi obsługującej formularz kontaktowy
 * (np. Formspree, Getform, Basin – dowolna usługa przyjmująca zapytanie POST
 * z polami formularza i odpowiadająca w formacie JSON).
 *
 * Dopóki wartość jest pusta, formularz po kliknięciu „Wyślij zapytanie"
 * otwiera program pocztowy odwiedzającego z gotową wiadomością zaadresowaną
 * na adres z sekcji „Kontakt" w index.html.
 *
 * Przykład: var FORM_ENDPOINT = 'https://formspree.io/f/abcdwxyz';
 */
var FORM_ENDPOINT = '';
