# shayla-designs.com

Static portfolio site: `index.html` (home) and `cortex.html` (Cortex case study).
No build step. Edit the HTML, commit, and GitHub Pages republishes.

- `css/site.css`: shared and phone-size rules
- `js/site.js`: phone menu and home-page case study tabs
- `images/`: all images

**To do:** the Resume, LinkedIn and Email links are placeholders (`#resume`, `#linkedin`, `#email`) for now. Swap in the real links in `index.html` and `cortex.html` when ready.

## Publish on GitHub Pages
1. Push this folder to a public repository.
2. Settings → Pages → Source: deploy from branch `main`, folder `/ (root)`.
3. Under Custom domain, enter your domain, then update DNS at your registrar as GitHub shows.
4. Tick "Enforce HTTPS" once the certificate is issued.
