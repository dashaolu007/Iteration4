# Recommended Production Security Headers

GitHub Pages does not provide full per-site HTTP security-header configuration. The package includes a conservative CSP meta tag, but production environments should set real HTTP headers at the CDN or reverse-proxy layer.

Recommended starting point:

```text
Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self' mailto:; upgrade-insecure-requests
Referrer-Policy: strict-origin-when-cross-origin
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Resource-Policy: same-origin
```

Review the policy before adding analytics, forms, videos or third-party integrations.
