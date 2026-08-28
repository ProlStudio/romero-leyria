# Estudio Jurídico Romero Leyria y Asociados — Production Interface

Generated under **PROL_BASE v1.7.3** + **PROL_PROFESIONAL v3** + **PROL_VERTICAL_ABOGADOS v1.0**,
from `PRODUCTION_BRIEF_Romero_Leyria.md`.

Status: **structurally Production-Ready** per PROL_BASE 3.3 — the interface is
complete and deployable, but several Production Dependencies are currently
satisfied by Standardized Placeholders because the corresponding Client
Resources were not available in the Production Brief. These are listed below
and must be resolved before the site goes live.

---

## 1. Project structure

```
romero-leyria/
├── index.html                  Homepage
├── areas-de-practica.html      Secondary page (Laboral / Civil / Sucesiones, in-page anchors)
├── contacto.html                Contact page (form + WhatsApp + contact info)
├── legal/
│   ├── privacidad.html          Política de Privacidad (placeholder legal copy)
│   └── terminos.html            Términos y Condiciones (placeholder legal copy)
├── assets/
│   ├── css/styles.css           Design system + all component styles
│   ├── js/main.js               Nav, FAQ accordion, WhatsApp links, form redirect
│   ├── icons/                   PROL Icon Library folder structure (see §3)
│   └── images/placeholders/     Placeholder OG image
├── robots.txt
├── sitemap.xml
└── README.md                    This file
```

3 primary public pages, as required by PROL_PROFESIONAL (max 3). Legal pages
do not count toward that limit, per spec.

Per PROL_VERTICAL_ABOGADOS §"SITE ARCHITECTURE — ÁREAS DE PRÁCTICA", the three
áreas de práctica are implemented as in-page anchor sections within
`areas-de-practica.html` (`#derecho-laboral`, `#derecho-civil`,
`#sucesiones`) rather than as separate dedicated pages, since the Production
Brief did not request a per-área SEO override.

---

## 2. REQUIRED REPLACEMENTS BEFORE LAUNCH

These are real production blockers, not cosmetic notes. Ordered by priority.

### 🔴 Blocker — WhatsApp / phone number
No phone or WhatsApp number was provided in the Production Brief. This is a
hard blocker: PROL_BASE's default contact/lead-capture behavior is a
WhatsApp redirect, and every CTA on this site (floating button, hero CTAs,
contact form, footer) depends on it.

**Fix:** open `assets/js/main.js` and replace the single placeholder value:
```js
window.PROL_CONFIG = {
  whatsappNumber: "REEMPLAZAR_NUMERO_WHATSAPP", // ← replace with real number, digits only, intl format
  ...
};
```
No other file needs to change — every WhatsApp link on the site reads from
this one value (Production Interface stability, PROL_BASE §5.10–5.11).

### 🔴 Blocker — Domain
No domain was confirmed (client selected "necesito que lo gestionen"). All
canonical URLs, Open Graph URLs, `robots.txt` and `sitemap.xml` currently use
the placeholder `https://DOMINIO-PENDIENTE.com.ar/`.

**Fix:** once PROL acquires the domain, find-and-replace
`DOMINIO-PENDIENTE.com.ar` across all HTML files, `robots.txt`, and
`sitemap.xml`.

### 🟡 Needs confirmation — Service location
The Production Brief has no confirmed city/location field. The bar
registration references "Colegio de Abogados de Villa Dolores," which is a
plausible signal but was never explicitly confirmed by the client as the
practice's service area. **No location claim was added to the site content
or structured data** to avoid publishing an unconfirmed fact. Once
confirmed, add: a `PostalAddress`/`areaServed` block to the JSON-LD in
`index.html`, a visible service-area line (hero credentials or footer), and
local SEO metadata.

### ✅ Resolved — Icon Library SVGs
The real PROL icon SVGs were dropped into `assets/icons/**` (84 files across
all 9 categories, matching `03__ICON_LIBRARY.md` exactly). They render as
CSS mask stencils, not `<img src>` — see **§6 Icon rendering** below for why.

### ⏸️ On hold — Personal photo (bio)
`bio.jpg` (a real personal photo of Dr. Romero Leyria, not stock/AI) was
resized to `assets/images/bio-juan-romero-leyria.jpg` and briefly wired into
the hero. Per Franco's instruction it's set aside for now — the file is
still in the project, just not referenced from any page.

### ✅ Resolved — Hero background image
Per Franco's explicit instruction, `headerbg.jpg` from the same `imagenes/`
folder — used purely as visual/atmosphere, replicating the old site's header
imagery — is now the hero background (`assets/images/hero-background.jpg`),
under a dark gradient overlay for text contrast. Two notes for production:
- **Resolution:** the source file is only 750×423px. It's fine on mobile/
  tablet but will look soft blown up on large desktop screens. A higher-res
  version (or a proper photo shoot once scheduled) would sharpen this.
- **What it shows:** this looks like a courthouse in Córdoba Capital — a
  real, identifiable building, not generic stock. It's used here as
  atmosphere only; no caption or copy claims it as "our office," which
  matters given the location conflict in §7 (unconfirmed whether the
  practice is in Villa Dolores, Córdoba Capital, or both).

### ✅ Resolved — Logo
Franco dropped a real, current logo directly at `assets/images/logo.jpg` —
a circular navy/gold seal ("Juan Manuel Romero Leyria — Abogado"). This is
a **different file** from `imagenes/logo.jpeg` (the old "JR Abogado" flyer
flagged in §7, which prints the excluded Derecho de Familia área and was
never used). The new seal carries no conflicting text, so it's wired into
the header on all 5 pages as a 40px circular mark next to the existing
typographic wordmark.

One small positioning note, not a blocker: the seal reads "Abogado"
(singular), which sits a little at odds with the site's current "Estudio
... y Asociados" / 2+ lawyers framing. Worth a mention to the client
alongside the other §7 confirmations, but a personal seal next to a firm
wordmark is a common enough pattern that it doesn't need to hold up launch.

### 🟡 Needs production resource — PROL isotype
`assets/icons/prol-isotipo.svg` is referenced in every footer (PROL
signature, PROL_BASE §09.6) but is not an item in `03__ICON_LIBRARY.md`'s
enumerated list — it's a separate standard PROL brand asset. Drop the real
file at that path; no reference changes needed.

### 🟢 Cosmetic — Open Graph cover image
`assets/images/placeholders/og-cover-placeholder.jpg` is a generated
text-only placeholder card (studio name + category, no photography/AI
imagery), clearly marked "PLACEHOLDER" in the image itself. Replace with a
real branded cover image when available; not a launch blocker.

### ✅ Resolved — Favicon
Derived from the new logo seal: `assets/images/favicon-32.png` (browser
tab icon) and `assets/images/apple-touch-icon.png` (180×180, iOS home
screen), referenced via `<link rel="icon">` / `<link rel="apple-touch-icon">`
on all 5 pages.

---

## 3. Content flagged during production (from the Production Brief)

These are not placeholders — they're real ambiguities in the source brief
that a copy/production decision should resolve, ideally with the client,
before or shortly after launch:

- **"1 año" of experience** is displayed literally (hero credentials) as
  given by the client, alongside "Estudio con 2+ abogados." The Brief flagged
  a possible ambiguity (individual tenure vs. firm tenure) — confirm with the
  client if this should be reworded.
- **Business name is provisional** ("Estudio Jurídico Romero Leyria y
  Asociados" — client stated it will likely change mid-term). Rebrand will
  require search-replace across all pages, footer, JSON-LD, and metadata.
- **Practice-area framing**: the three areas (Laboral, Civil, Sucesiones) are
  presented as equal, since the client selected all three as "áreas de
  práctica principales" in the intake form. The client's separate note about
  wanting to grow into Labor Law long-term was treated as internal context,
  not published verbatim, to avoid implying the firm is not yet established
  in its current areas.

---

## 7. ⚠️ UNRESOLVED — conflicts vs. the client's earlier site attempt

A prior site for this same client exists at
https://efranco18.github.io/romero-leyria/ (found after this build, along
with the `imagenes/` folder). Its content **conflicts materially** with the
current Production Brief on points that are not stylistic — they change
what the site is allowed to claim. Per PROL_BASE §2.5 (Project Brief takes
precedence over Supporting Inputs; do not reconcile conflicts by assuming),
**none of this was merged into the build.** It needs a decision from the
client/Franco before it's used:

| Field | Current Brief (used in this build) | Old site (`efranco18.github.io`) |
|---|---|---|
| Años de ejercicio | "1 año" | "Más de 15 años" |
| Colegio de Abogados | Villa Dolores | Córdoba |
| Áreas de práctica | Laboral, Civil, Sucesiones | Ciudadanía Italiana (principal), Sucesiones, Declaratoria de Herederos, Accidentes de Tránsito, **Derecho de Familia**, Usucapión |
| Derecho de Familia | Explicitly excluded ("clientes_no_deseados") | Listed as a practice area |
| Teléfono/WhatsApp | Not provided | 351 265-8754 |
| Email | romeroleyriajuanmanuel@**hotmail**.com | romeroleyriajuanmanuel.abogado@**gmail**.com |
| Ubicación | Not provided | Two offices: Villa Cura Brochero (Rita Castro de Soria 917) and Córdoba Capital (Miguel C. del Corro 342) |
| Posicionamiento | "Estudio ... y Asociados", 2+ abogados | "JR Abogado", solo practitioner framing |

`logo.jpeg` (the "JR Abogado" mark) prints several of these old claims
directly as text in the image (old area list, including Derecho de
Familia), so using it as-is would republish exactly the information this
build deliberately left out. `headerbg.jpg` shows a courthouse that doesn't
match either confirmed-or-unconfirmed location and reads as generic/stock —
not verified as this client's actual office.

**What this build did NOT do:** guess which source is current and merge it.
**What it needs:** confirmation from the client on each row above — most
likely the old site is outdated (rebrand, dropped Family Law, new studio
name/size), but "1 año" vs "15+ años" and two real, missing contact channels
(phone/WhatsApp, a second email) are big enough that they shouldn't be
assumed either way.

---

## 4. Compliance implementation (PROL_VERTICAL_ABOGADOS)

- No superlative, comparative, or outcome-guarantee language appears
  anywhere in the generated copy (checked: hero, about, differentiators,
  process, FAQ).
- The FAQ answer to "¿qué posibilidades tengo de ganar mi caso?" explicitly
  avoids promising outcomes, consistent with the module's non-negotiable
  Copy Restrictions.
- The contact form (`contacto.html`) is limited to Nombre, Teléfono, and a
  categorical "Motivo de consulta" select (Laboral / Civil / Sucesiones /
  Otra) — no free-text case-description field.
- A confidentiality note appears next to the contact form and contact info.
- No testimonials, case studies, or fabricated social proof were included
  (none were available; Differentiators/Process/Experience are used instead,
  per the vertical module's guidance).
- Pricing is deliberately omitted; the FAQ explains fee structure generally
  without figures.

---

## 5. Technical notes

- Pure HTML/CSS/vanilla JS — no build step, no framework, no external JS
  dependencies. Google Fonts is the only external asset (Source Serif 4 +
  Inter).
- Mobile-first responsive layout; single breakpoint cluster around 900px/
  640px/560px per component.
- Contact form has no backend: submission redirects to WhatsApp with a
  pre-filled message built from the entered fields (PROL_BASE default
  behavior).
- FAQ accordion, mobile nav, sticky header, and the `?motivo=` preselect
  (used by the links on `areas-de-practica.html`) are implemented in
  `assets/js/main.js` — no other JS files.
- `prefers-reduced-motion` is respected globally.

## 6. Icon rendering (mask, not `<img src>`)

The PROL icon SVGs are single-color outline icons using `stroke="currentColor"`.
`currentColor` only resolves against page CSS when an SVG is *inline* —
loaded via `<img src="...svg">`, the browser treats it as an opaque external
document and `currentColor` falls back to black, regardless of any CSS
`color` set on the `<img>` or its ancestors. That made every icon on a dark
background (footer, PROL signature) render as invisible black-on-navy.

Fix: every icon is now a `<span class="icon ...">` with no `src` — the icon
file is set as a CSS mask (`mask-image`/`-webkit-mask-image`) and painted
with `background-color: currentColor`, so it recolors correctly through
ordinary CSS `color` on every background. See `.icon` in `styles.css` (top
of file) plus the per-context classes (`.credential__icon`,
`.footer-contact-list .icon`, etc.) for sizing/color. No build step needed —
this works with the SVG files exactly as provided by the icon library,
un-modified.
