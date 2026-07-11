# Slegers-Marivoet & C° — creatieve GSAP hero

Een moderne, editoriale hero voor de homepagina van Slegers-Marivoet & C°. Het ontwerp combineert het historische karakter van het familiebedrijf met een hedendaagse, technisch sterke presentatie.

## Concept

- krachtig rood-geel merkkader;
- groot typografisch statement: **Warmte met een verleden. Techniek voor morgen.**;
- gelaagde fotocollage met historische bedrijfsbeelden;
- groot grafisch jaartal **1929** in de achtergrond;
- geanimeerde warmtelijnen;
- ronddraaiend jubileumzegel;
- beeldcarrousel met diagonale clip-path-overgangen;
- magnetische CTA-knoppen op desktop;
- subtiele 3D-parallax op muisbeweging;
- scrollreactie via GSAP ScrollTrigger;
- volledige ondersteuning voor mobiel en `prefers-reduced-motion`.

## Project starten

Vereisten: Node.js 20 of nieuwer.

```bash
npm install
npm run dev
```

Open daarna de lokale Vite-URL die in de terminal verschijnt.

## Productiebuild

```bash
npm run build
```

De geoptimaliseerde bestanden worden in `dist/` geplaatst.

## Belangrijkste bestanden

```text
index.html
src/main.js
assets/
  hero-fleet.jpg
  hero-garage.jpg
  hero-van.jpg
  hero-workshop.jpg
  logo-slegers-marivoet.png
```

## Integratie in een bestaande website

1. Neem de volledige `<section class="hero">...</section>` uit `index.html` over.
2. Verplaats de CSS uit de `<style>`-tag naar het centrale stylesheet.
3. Kopieer `src/main.js` naar de JavaScript-bundel van de website.
4. Installeer GSAP:

```bash
npm install gsap
```

5. Controleer de paden naar de afbeeldingen in `assets/`.
6. Vervang de tijdelijke ankerdoelen zoals `#contact`, `#diensten` en `#werkwijze` door de echte sectie-ID's of URL's.

## Aanpasbare inhoud

- Hoofdtitel: `.hero__title`
- Introductietekst: `.hero__lead`
- CTA's: `.hero__actions`
- Kerncijfers: `.hero__proof`
- Carrouselteksten: `captions` in `src/main.js`
- Automatische wisseltijd: `autoplayDelay` in `src/main.js`
- Merkkleuren: CSS-variabelen bovenaan `index.html`

## Toegankelijkheid en prestaties

- semantische headingstructuur;
- toetsenbordtoegankelijke navigatie en carrouselknoppen;
- `aria-live` voor veranderende fotobijschriften;
- eerste hero-afbeelding en logo worden prioritair geladen;
- overige afbeeldingen worden lazy geladen;
- animaties worden sterk beperkt wanneer de gebruiker verminderde beweging heeft ingesteld;
- muisparallax en magnetische beweging zijn uitgeschakeld op touchapparaten.
