# Projekt-Druk

Modernizacja strony projekt-druk.pl. Ciemny motyw (bez przełącznika), zachowane logo, submarki i treści. Nowy, prosty landing page z "noisy gradient" w hero.

## Podgląd

```bash
cd projekt-druk-2027
python3 -m http.server 8002
```

Otwórz `http://localhost:8002` (albo po prostu `index.html`).

## Pliki

- `index.html` — strona
- `styles.css` — ciemny motyw, gradient z szumem, layout, responsywność
- `main.js` — sticky header, animacje wejścia, przycisk "do góry", rok w stopce
- `img/` — oryginalne zdjęcia i favicon z obecnej strony

Oryginał (HTML/CSS/JS + zdjęcia) leży obok w `../projekt-druk-original/`.

## Co zachowane

- Logo (inline SVG) i cztery submarki — wyciągnięte dokładnie z obecnej strony
- Wszystkie teksty i dane kontaktowe
- Ciemna kolorystyka i czerwony akcent marki
- Zdjęcia z obecnej strony

## Co zmienione

- Nowy hero z gradientem (czerwony blask + szum) i dużym wordmarkiem
- Nagłówek sticky z nawigacją i CTA
- Sekcje O nas / Kontakt jako czytelny landing page
- Typografia: Archivo + IBM Plex Mono (z polskimi znakami)
- Subtelne animacje wejścia, hover na zdjęciach, przycisk powrotu na górę
- Kontakt: klikalne `tel:` / `mailto:` i link do mapy zamiast starej mapy SVG
- `prefers-reduced-motion` i semantyczny HTML
- Drobna korekta literówki: „wydruku” → „wydruki” w sekcji Technologia

## Deploy

Statyczna strona — wgraj folder na hosting (GitHub Pages, Netlify albo hosting Projekt-Druk).
