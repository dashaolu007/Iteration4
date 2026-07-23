# Architecture

## Delivery model

The website is deliberately built as a dependency-free static package because the current hosting target is GitHub Pages. The site can be served directly without a runtime, package installation or build step.

## Structure

- `index.html` and the other root HTML pages provide crawlable, resilient content.
- `assets/css/styles.css` contains the design system, responsive layouts and motion preferences.
- `assets/js/app.js` provides progressive enhancement only. Core content and navigation remain usable without JavaScript.
- `assets/img` contains optimized WebP and PNG images with explicit dimensions to reduce layout shift.
- `sw.js` provides a lightweight same-origin cache.

## Performance principles

- System font stack prevents font-loading layout shifts.
- Hero image is preloaded and explicitly sized.
- Below-fold imagery uses lazy loading.
- JavaScript is deferred.
- No third-party trackers or font CDNs are included.
- All pages use relative URLs for GitHub Pages compatibility.

## Accessibility principles

- Semantic landmarks and headings
- Skip link
- Visible keyboard focus
- Keyboard-operable tabs and menus
- Reduced-motion support
- Strong contrast and non-fatiguing data neutrals
- Descriptive image alternatives

## Upgrade path

The site can later be migrated into the existing Medivo Next.js 15 package while retaining the same content model, visual tokens and route structure.
