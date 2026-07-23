# Deploy to dashaolu007/Test2

## Recommended method

1. Download and extract this package.
2. Open the existing `Test2` repository locally.
3. Back up or create a branch from the current site.
4. Remove the old website files from the repository root.
5. Copy the contents of `Medivo_Enterprise_GitHub_Pages_2026` into the repository root.
6. Commit and push to `main`.
7. Open GitHub repository settings.
8. Under **Pages**, choose **GitHub Actions** as the source.
9. Monitor the included **Deploy Medivo to GitHub Pages** workflow.
10. Verify `https://dashaolu007.github.io/Test2/` after deployment.

## Command-line example

```bash
git clone https://github.com/dashaolu007/Test2.git
cd Test2
git checkout -b enterprise-redesign
# Copy this package's contents into the repository root.
git add .
git commit -m "Rebuild Medivo as enterprise-grade public website"
git push -u origin enterprise-redesign
```

Merge the branch after review.

## Custom domain

If Medivo will use `medivosolutions.com`, rename `CNAME.example` to `CNAME` and confirm the domain's DNS and HTTPS configuration before publishing.
