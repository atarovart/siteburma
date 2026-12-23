# nutriburма — bilingual website scaffold

A responsive, multi-page RU/EN website scaffold for the nutriburма nutrition practice. It is intentionally built with plain HTML, CSS and vanilla JavaScript: no framework, build pipeline, package manager or paid asset dependency is required.

## Visual theme and motion

The default visual system is a dark editorial palette: near-black graphite surfaces, soft ivory typography, muted burgundy highlights and slate-blue secondary accents. The RU and EN page sets share the same tokens in `assets/css/style.css`; the social preview, favicon, wordmark and orbital illustration use the matching dark palette as well.

In-page navigation uses native smooth scrolling with anchor offsets for the sticky header. The site also keeps its scroll-progress indicator and restrained reveal transitions. Visitors who enable `prefers-reduced-motion` receive instant anchor navigation and reduced animation.

## Preview locally

Open `index.html` directly in a browser. It opens the Russian home page, and the navigation, styles and images work from local files without starting a server. Internal links open each page's `index.html` file; this is required by browsers when using `file://`.

Local file previews show filenames such as `index.html` in the address bar; browsers cannot apply clean-URL rewrites to `file://` paths. On Apache hosting, `.htaccess` redirects direct `index.html` and legacy `.html` URLs to clean URLs, while the root page leads to `/ru/`.

## Project map

```text
.
├── index.html                 # Redirects to the Russian home page
├── 404.html                   # Root-level host fallback
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── ru/                         # Russian pages
├── en/                         # English pages
└── assets/
    ├── css/style.css           # Design system and responsive layout
    ├── js/site.js              # Navigation, scroll, filters, demo form
    ├── js/site-config.js       # Domain, contact, analytics and form switches
    └── img/                    # Original SVG artwork and social preview PNG
```

See `BRIEF-AUDIT.md` for the source-brief review and the items that still require confirmation; `LAUNCH-CHECKLIST.md` is the production handoff checklist.

Each language folder contains the same page set: home, services, consultation, journal, two sample articles, digital products, about, FAQ, contact, privacy policy, technical maintenance and localized 404. Page content is plain HTML and can be edited directly. Shared visual tokens and layout are in `assets/css/style.css`; interactions are in `assets/js/site.js`.

## First edits

1. Replace every `YOUR-DOMAIN.COM` placeholder with the final HTTPS domain. Update canonical URLs, alternate-language links, Open Graph URLs, `robots.txt`, `sitemap.xml` and `site-config.js` together.
2. Add verified biography details, education, credentials, professional scope, session duration, prices, terms, portrait and confirmed social profiles. The scaffold intentionally does not invent these facts.
3. Replace editorial drafts with reviewed articles and real sources. The two example articles are educational drafts, not clinical advice.
4. Confirm service names, package scope, cancellation and rescheduling terms, refund policy, gift certificates and actual payment methods.
5. Complete `ru/privacy.html` and `en/privacy.html` against the real operator, data flows, providers, regions, retention periods and actual security controls. They are templates, not a legal compliance certificate.
6. Select a backend and a data architecture before enabling booking, file uploads, email, calendar, payment, CRM or analytics integrations. The current forms are visual prototypes only.

## Form and file-upload status

`assets/js/site-config.js` has `forms.demoMode: true`. The consultation form performs browser-side validation only. It does not submit data, email anything, write to Google Sheets, or upload files. A selected file remains in the browser and is discarded when the page is closed. The 10 MB check is a convenience check, not a secure upload implementation.

Before enabling production forms, implement server-side validation, CSRF protection, rate limiting, spam protection, file-type and content inspection, size limits, malware scanning, private storage, access controls, retention and deletion. Do not collect lab reports or other health-related documents until the legal basis, consent, data location, access model and security process are reviewed.

## Data protection and regional deployment

This project is not represented as compliant with Russian, Kazakh, US, EU/UK or other privacy laws. It is a static front-end scaffold and currently transmits no enquiry data. The privacy pages contain explicit `[PLACEHOLDER]` fields and should not be published as final legal notices.

Important deployment questions identified from the brief:

- **Russia:** assess Part 5 of Article 18 of Federal Law No. 152-FZ for localisation of personal data of Russian citizens, and separately assess cross-border transfer requirements. Health information can be a special category under Article 10. Consent requirements and the form of a separate consent should be reviewed against the current wording of the law.
- **Kazakhstan:** assess Article 12 of the Law of the Republic of Kazakhstan “On Personal Data and Their Protection”, including the local database-storage rule and amendments adopted in 2026, their commencement and transitional provisions.
- **Other regions:** establish the controller, applicable privacy/cookie rules, lawful bases, processor contracts, international-transfer mechanisms and retention schedule based on actual target markets and users.
- **Google services:** Google Analytics, Google Tag Manager, Google Sheets, Google Calendar, Google Drive, Google Forms and Google-hosted email are not connected in this scaffold. Do not connect them to personal or health data before reviewing location, transfer, processor and contract requirements.

Analytics is deliberately disabled in `site-config.js`. Do not paste GA4 or GTM tags into the pages until the legal and regional data architecture is approved. The website currently sets no analytics cookies. The only external runtime dependency is Google Fonts CSS and its font-file endpoint, loaded from each page head; for a production deployment with stricter privacy or performance requirements, download and self-host the licensed font files instead.

## Fonts and assets

The display typeface is **Cormorant Garamond** and the interface typeface is **Manrope**. Both are distributed under the SIL Open Font License. Font files are not bundled; the pages load the stylesheet from Google Fonts. License references:

- https://github.com/google/fonts/tree/main/ofl/cormorantgaramond
- https://github.com/google/fonts/tree/main/ofl/manrope

The mark, favicon and orbital diagrams in `assets/img/` are original SVG artwork created for this scaffold. The social preview (`og-cover.png`) is also original. No stock photography or paid asset library is used.

## SEO and multilingual setup

- Every page has a unique title, meta description, canonical URL, Open Graph tags and a language declaration.
- RU/EN equivalents include reciprocal `hreflang="ru"`, `hreflang="en"` and a Russian `x-default`.
- `sitemap.xml` lists the 24 indexable localized pages using clean URLs. The maintenance and 404 pages are intentionally excluded and marked `noindex`. Configure the static host to use the root `404.html` as its custom not-found page; individual language-specific 404 pages are also available.
- `robots.txt` points to the sitemap. Submit it to Yandex Webmaster and Google Search Console after the final domain is verified. Yandex uses the alternate links in each page `<head>` for localized versions; its current documentation says not to rely on sitemap language annotations for that purpose.
- The current content is language-specific but not yet separately localised by country. Do not create near-duplicate doorway pages for Russia, Kazakhstan or the US. Add region-specific URLs only when there is genuinely different service information, currency/pricing, legal notice, local availability or user intent.
- Local SEO requires confirmed business location/contact details and verified profiles. No fake address, fabricated regional office or `LocalBusiness` schema is included.
- Reference documentation: [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions), [Google multi-regional sites](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites), [Yandex localized pages](https://yandex.com/support/webmaster/en/yandex-indexing/locale-pages), [Yandex Sitemap](https://yandex.com/support/webmaster/en/indexing-options/sitemap).

## Accessibility and interaction notes

Semantic landmarks, visible focus states, keyboard-operable navigation, labelled form controls, live form feedback, reduced-motion support and responsive layouts are included. Motion is intentionally restrained and non-essential. Review contrast and keyboard behaviour again with real content and assistive technology before launch.

## Known limitations

- No production backend, booking calendar, email delivery, file storage, payments, customer account, CMS or CRM integration.
- No real prices, reviews, credentials, testimonials, office location or social URLs were supplied; these are left out rather than fabricated.
- Privacy notices are drafts and require review by counsel familiar with the actual operating entity and markets.
- Domain placeholders must be replaced before deployment or search indexing.
