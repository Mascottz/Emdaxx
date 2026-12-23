# Emdax

A static multipage website for Emdax. Serve the repository root using a static web server.

## Search and social previews

The canonical URLs, sitemap, robots file and Open Graph and X metadata use `https://www.emdaxx.online/`. WhatsApp and Facebook use the Open Graph tags. The share image is `assets/social-share.jpg`; keep it publicly accessible at that URL. Confirm that HTTPS and the `www` host are configured when deploying, and redirect other host variants to the canonical host. Social platforms may cache older previews.

Social profiles are linked from the footer on every public page and from the Contact page: X is `@emdaxx_ltd` (`https://x.com/emdaxx_ltd`) and Facebook is Emdaxx Solutions ltd (`https://www.facebook.com/profile.php?id=61597437497978`). The footer is duplicated in each HTML file, so update every copy (and the Contact block in both `contact.html` and the `contact` template in `script.js`) if a profile URL changes.

Each page contains a static snapshot of its main content for search engines and visitors before JavaScript runs. The interactive version is rendered from `script.js`; whenever page copy or layout changes there, update the corresponding static `<main>` snapshot too, so both versions remain consistent.
