# Test Matrix

Last run (`npx playwright test`, Chromium desktop + Pixel 7): 197 passed, 103 skipped (viewport-specific tests on mobile), 0 failed.

| Area | Scenarios | Test File |
|---|---|---|
| Home | title, meta, heading, texts, text slide-in (timing, replay, reduced motion, narrow screens), dark strip on the big photo (desktop only), Houzz badges in one centred row, years of practice follow the current year, console errors, tab icon (SVG, PNG, touch icon), unknown path | routes/home.spec.ts |
| Pages | texts, contacts form, no overlaps; images load on home/portfolio/press/partners; partners "Показать больше" when the page is one column; slideshow arrows and frame size; press thumbnails and full-screen viewer; tab titles; dark background down to the white footer; 6 PDFs served | routes/pages.spec.ts |
| Menu, footer, layout | brand links to Home, desktop menu keeps its distance from content, no empty space under the footer, page content centred on the dark background, items and hrefs, active item, dropdown menu when the page is one column (open, close, header), footer links, desktop geometry | components/site.spec.ts |
| Responsive | 7 viewports: no horizontal overflow on home and subpages, links within viewport | responsive/responsive.spec.ts |

Not tested: visual regression, Firefox/WebKit, accessibility audit.
