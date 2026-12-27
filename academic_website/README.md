# Academic website – first draft

## Preview
Extract the ZIP and open `index.html` in a browser. All pages work locally without a build step. Publication search and citation copying are client-side enhancements; all content is present in HTML.

## Before publishing
- Confirm the profile name (Gabriele Giangreco), current role and affiliations; the site is a provisional draft. Add only confirmed ORCID, Google Scholar, ResearchGate and contact information.
- The two papers are a selected bibliography, not a complete list. Official records: https://iris.unina.it/handle/11588/1055359 and https://eurekamag.com/research/110/325/110325237.php; second paper also indexed by J-GLOBAL (linked on page). No DOI is assigned to unpublished work.
- Replace each descriptive summary with the full author-written abstract when you have the right to publish it. Add only permitted manuscript versions and then add `citation_pdf_url` with the absolute PDF URL to the corresponding article page. Do not upload publisher PDFs without permission. Google Scholar inclusion is not guaranteed: https://scholar.google.com/intl/en/scholar/inclusion.html
- The conceptual navigation graphic is decorative, not flight data. No confidential project details or unverified quantitative results are included.
- `robots.txt` permits search crawlers (including OAI-SearchBot) and opts out of GPTBot training crawling; change this separately if desired. Neither choice guarantees citations.

## Publish for free with GitHub Pages
1. Create a public repository named `YOUR-USERNAME.github.io` (replace YOUR-USERNAME with your GitHub account name).
2. In the extracted directory, run `python3 configure_site.py https://YOUR-USERNAME.github.io` to create the correct sitemap and canonical URLs. No real URL is assumed in the draft.
3. Upload the contents of this folder, including the `publications` folder and `.nojekyll`, to the repository root. The configuration script and this README need not be uploaded.
4. Open Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save.
5. Open the public site URL and check each page. Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools after verifying site ownership.

Official guide: https://docs.github.com/en/pages/quickstart
OpenAI search guidance: https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt
