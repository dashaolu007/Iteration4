# Medivo Enterprise GitHub Pages Package

This package is a full rebuild of the Medivo public website for direct deployment to the existing GitHub Pages project at:

`https://dashaolu007.github.io/Test2/`

## What is included

- Bold, premium health-technology homepage
- Human-centred, real-looking AI-generated healthcare imagery
- Gentle animated medical-equipment rain in the homepage hero
- Responsive desktop, tablet and mobile navigation
- Accessible keyboard navigation, tab controls and reduced-motion support
- Light and dark themes
- Solutions, Clinics, Investors, Partners, Company, Insights, Trust Centre and Contact pages
- Contact routing to `daniel@medivosolutions.com`
- SEO metadata, Open Graph image, structured organization data, sitemap and robots file
- Web manifest and lightweight offline cache
- GitHub Pages deployment workflow
- Privacy and terms drafts
- Security contact file
- No external trackers, third-party fonts or advertising scripts

## Deploy to the Test2 repository

1. Back up the existing repository.
2. Copy every file and folder from this package into the repository root.
3. Commit and push to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Set **Source** to **GitHub Actions**.
6. The included workflow will deploy the site.

The repository root should look like this:

```text
.github/
.well-known/
assets/
index.html
solutions.html
clinics.html
investors.html
partners.html
company.html
insights.html
security.html
contact.html
privacy-policy.html
terms-of-use.html
404.html
manifest.webmanifest
robots.txt
sitemap.xml
sw.js
.nojekyll
```

## Contact form behaviour

The contact page is intentionally static and prepares an email addressed to:

`daniel@medivosolutions.com`

For a production CRM workflow, replace the mailto behaviour in `assets/js/app.js` with an approved form endpoint.

## Before public production launch

- Have Canadian legal counsel review Privacy Policy and Terms of Use.
- Replace any roadmap language that is no longer current.
- Confirm all product capability statements against the actual released product.
- Add real customer testimonials only after obtaining written permission.
- Configure security headers through Cloudflare, a reverse proxy or a different host if stronger HTTP-header control is required.
- Run Lighthouse, accessibility and link checks after every major update.
