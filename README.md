# Monikadr

Strona portfolio Moniki – fotografia portretowa. Zwykły HTML, CSS i JavaScript,
bez frameworka i bez kroku budowania: katalog główny repozytorium jest gotową stroną.

Hosting: GitHub Pages (gałąź domyślna, katalog główny) pod adresem
<https://karowarz.github.io/monikadr/>.

## Podgląd lokalny

```sh
python3 -m http.server 8000
```

i otwórz <http://localhost:8000/>. Dowolny inny serwer plików statycznych też zadziała.

## Struktura

| Plik | Co zawiera |
| --- | --- |
| `index.html` | cała strona główna – wszystkie teksty i miejsca na zdjęcia |
| `polityka-prywatnosci.html` | strona polityki prywatności (placeholder) |
| `assets/css/style.css` | wygląd; układ mobilny zaczyna się poniżej 768 px |
| `assets/js/config.js` | ustawienie formularza (`FORM_ENDPOINT`) |
| `assets/js/main.js` | menu, slidery, filtry portfolio, formularz |
| `assets/img/` | logo, favicon, obrazek do podglądu w social mediach, zdjęcia |
| `assets/fonts/` | fonty Bodoni Moda i Jost z licencją (`LICENSE.txt`) |

## Co trzeba jeszcze uzupełnić

Wszystko, co jest w nawiasach kwadratowych, to placeholder z projektu. Najprościej
użyć „znajdź i zamień” w edytorze.

| Placeholder | Co wpisać | Gdzie |
| --- | --- | --- |
| `[MIASTO]` | miasto | `index.html` (tytuł i opis strony, hero, portfolio, kontakt) |
| `[twój e-mail]` | adres e-mail | `index.html` (sekcja „Kontakt”: link i atrybut `action` formularza), `polityka-prywatnosci.html` |
| `[CENA]` | ceny pakietów | `index.html`, sekcja „Oferta” |
| `[30]`, `[60]`, `[90]`, `[10]`, `[25]`, `[40]`, `[4]` | czas sesji, liczba zdjęć i osób w pakietach | `index.html`, sekcja „Oferta” |
| `[14]` | liczba dni do oddania galerii | `index.html` (wartości, oferta, FAQ) |
| `[X]` | od ilu lat fotografujesz | `index.html`, sekcja „O mnie” |
| `[Dwa, trzy zdania o sobie…]` | tekst o sobie | `index.html`, sekcja „O mnie” |
| `[Tu wstaw prawdziwą opinię…]`, `[Imię] · [rodzaj sesji]` | opinie klientów | `index.html`, sekcja „Opinie” |
| `[Potwierdź zasady…]`, `[mailowo / po wpłacie zadatku]` | odpowiedzi w FAQ | `index.html`, sekcja „Pytania” |
| `[24 godzin]` | czas odpowiedzi | `index.html`, sekcja „Kontakt” |
| treść polityki prywatności | cała strona | `polityka-prywatnosci.html` |
| `@monikadr__` / `instagram.com/monikadr__` | profil na Instagramie (jeśli się zmieni) | `index.html`, `polityka-prywatnosci.html` |

Adres strony (`https://karowarz.github.io/monikadr/`) występuje tylko w znacznikach
`og:url` i `og:image` w `<head>` pliku `index.html` – po podpięciu własnej domeny
trzeba go tam zmienić.

### Teksty w dwóch wersjach

Projekt mobilny ma miejscami krótsze teksty niż desktopowy. Takie fragmenty są
oznaczone w HTML klasami:

- `only-wide` – widoczne tylko na szerokich ekranach,
- `only-narrow` – widoczne tylko na telefonach.

Przykład: `bez sztywnych póz<span class="only-wide"> – ruch, gest, śmiech</span>`.
Jeśli tekst ma być wszędzie taki sam, wystarczy usunąć znacznik `<span>` i zostawić
jedną wersję. Tak samo oznaczone są elementy, których w projekcie mobilnym nie ma
(szósty slajd, siódma sesja w portfolio, czwarte pytanie w FAQ).

## Zdjęcia

Każde miejsce na zdjęcie to ramka z opisem w nawiasach, np.:

```html
<div class="card__photo photo photo--piasek">
  <span class="photo__label" role="img" aria-label="Miejsce na zdjęcie: Portret w plenerze">[4:5 – Portret w plenerze]</span>
</div>
```

Żeby wstawić zdjęcie, wrzuć plik do `assets/img/` i zamień linię ze `<span …>` na:

```html
  <img src="assets/img/portret-w-plenerze.jpg" alt="Portret kobiety w plenerze" loading="lazy">
```

Zdjęcie samo wypełni ramkę i zostanie przycięte do jej proporcji. Tekst w `alt`
to krótki opis zdjęcia dla czytników ekranu.

| Miejsce | Proporcje | Gdzie w `index.html` |
| --- | --- | --- |
| slider na górze (6 zdjęć) | 3:2 na desktopie, 4:5 na telefonie | komentarz `HERO + SLIDER` |
| portfolio (7 sesji) | 4:5 | komentarz `PORTFOLIO` |
| portret Moniki | 4:5 | komentarz `O MNIE` |
| Instagram (6 kafelków) | 1:1 | komentarz `INSTAGRAM` |
| podgląd w social mediach | 1200 × 630 px | plik `assets/img/og-placeholder.png` (podmień plik) |

W sliderze na górze podpis pod zdjęciem bierze się z atrybutu `data-caption`
(oraz `data-caption-wide` dla wersji desktopowej). W portfolio kategorię sesji,
po której działają filtry, ustawia atrybut `data-cat` (`portret`, `para`, `rodzina`).

## Formularz kontaktowy

Strona nie ma serwera, więc formularz działa na dwa sposoby:

1. **Domyślnie** (`FORM_ENDPOINT` puste) – po kliknięciu „Wyślij zapytanie” otwiera
   się program pocztowy odwiedzającego z gotową wiadomością na adres z sekcji
   „Kontakt”. Wystarczy więc uzupełnić `[twój e-mail]`.
2. **Przez zewnętrzną usługę** – załóż konto w usłudze do formularzy (np. Formspree,
   Getform, Basin) i wpisz otrzymany adres w `assets/js/config.js`:

   ```js
   var FORM_ENDPOINT = 'https://adres-z-uslugi';
   ```

   Od tej chwili wiadomości są wysyłane bez opuszczania strony.

Formularz sprawdza przed wysłaniem imię, adres e-mail, treść wiadomości i zgodę
na przetwarzanie danych.

## Logo

Pliki logo leżą w `assets/img/` – żeby zmienić logo, podmień plik, zostawiając nazwę:

| Plik | Gdzie jest używany |
| --- | --- |
| `logo.svg` | nagłówek i menu mobilne |
| `logo-fotografia.svg` | stopka (wersja z dopiskiem „fotografia”) |
| `favicon.svg` | ikona strony na karcie przeglądarki |
| `og-placeholder.png` | obrazek podglądu w social mediach |

Jeśli nowe logo ma inne proporcje, popraw atrybuty `width` i `height` przy
znacznikach `<img>` w `index.html` i `polityka-prywatnosci.html`.
