# aesimotic.cc

[![Checks](https://github.com/Aesimotic/aesimotic-cc/actions/workflows/checks.yml/badge.svg)](https://github.com/Aesimotic/aesimotic-cc/actions/workflows/checks.yml)
![No build step](https://img.shields.io/badge/build%20step-none-brightgreen)
![WCAG 2.2 AA](https://img.shields.io/badge/accessibility-WCAG%202.2%20AA%20tested-blue)

Source for **[aesimotic.cc](https://aesimotic.cc/)**, my portfolio as an IT support and web graduate (ICT30120 Certificate III in Information Technology).

It is a static site written in plain HTML and CSS with a few lines of JavaScript. There is no framework and no build step: Cloudflare serves the `aesimotic_cc/` folder exactly as it is.

![The portfolio homepage: a dark header, the name Anakin Carroll, a short introduction and an "At a glance" panel](docs/screenshot.webp)

## Highlights

- **Design tokens.** Every colour, font size and spacing value lives in [`ixtokens.css`](aesimotic_cc/ixtokens.css). The stylesheet may only use those tokens, and a lint rule fails the checks if a raw value appears anywhere else.
- **Mobile-first and responsive.** Base styles target a 360px screen and widen from there. No sideways scrolling at any width.
- **Accessible.** Semantic landmarks, one `h1`, a skip link, visible keyboard focus and reduced-motion support. Tested against WCAG 2.2 AA with axe in a real browser on every push.
- **Works without JavaScript.** The script only highlights the current menu item and opens a collapsed list for printing.
- **Security headers.** A Content-Security-Policy on the homepage, plus `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy` site-wide, set in [`_headers`](aesimotic_cc/_headers).
- **Light.** System fonts, WebP images, and no frameworks or third-party libraries.
- **Print-friendly.** Printing the page gives dark text on white with the menu and buttons removed.

## What is where

| Path                                | What it is                                               |
| ----------------------------------- | -------------------------------------------------------- |
| `aesimotic_cc/index.html`           | The portfolio page                                       |
| `aesimotic_cc/ixtokens.css`         | Design tokens                                            |
| `aesimotic_cc/ixstyling.css`        | Page styles, using the tokens only                       |
| `aesimotic_cc/ixscript.js`          | Menu highlighting. The page works without it.            |
| `aesimotic_cc/404.html`             | Page shown for addresses that do not exist               |
| `aesimotic_cc/_headers`             | Security and caching headers                             |
| `aesimotic_cc/assets/`              | Project images and PDFs                                  |
| `aesimotic_cc/iximages/`            | Logo, icons and the social sharing image                 |
| `aesimotic_cc/coursework-banner.js` | The "back to portfolio" bar on the coursework sites      |
| `aesimotic_cc/energy-drinks/` etc.  | Coursework websites from my course (see below)           |
| `tools/`                            | The checks that run on every push. Not part of the site. |
| `wrangler.jsonc`                    | Cloudflare settings                                      |

## Run it locally

```bash
npx wrangler dev
```

Open the address it prints. This behaves like the live site, including the 404 page and response headers.

## Checks

The checks live in `tools/` so the site folder stays free of tooling.

```bash
cd tools
npm ci
npm run check        # HTML validity, design-token rules, formatting, links
npx playwright install chromium   # first time only
npm run check:a11y   # accessibility and layout in a real browser
```

| Check                | Fails when                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------- |
| `npm run check:html` | The HTML is invalid, an image has no `alt`, or an inline style is used                              |
| `npm run check:css`  | A raw colour or size is used outside `ixtokens.css`, or `!important` or a `max-width` query appears |
| `npm run check:site` | A local link is broken, or a file that should not be published is in the site folder                |
| `npm run check:a11y` | axe finds a WCAG violation, the page scrolls sideways, or the console shows an error                |

[GitHub Actions](.github/workflows/checks.yml) runs all of them on every push and pull request.

## Publishing

Cloudflare Workers Builds is connected to this repository. Every push to `main` publishes the site; other branches get a preview address.

## Coursework sites

The `energy-drinks`, `deliciouso`, `utopia-travel` and `bendigo-tours` folders are websites I built during my course. They are kept as they were built, so they do not follow the standards above. The only addition is a small "back to portfolio" bar, which is a Web Component with its own shadow root so it cannot affect the page it sits on.

## Credits

- `bendigo-tours/images/fountain.png` is adapted from [Alexandra Fountain, Charing Cross, Bendigo](https://commons.wikimedia.org/wiki/File:Alexandra_Fountain,_Charing_Cross,_Bendigo,_Victoria,_Australia.jpg) by Dansforth on Wikimedia Commons, licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). The adapted image is shared under the same licence.
- The space imagery in `utopia-travel` was generated with AI tools, as the assessment brief required, and is labelled as such on the pages.
- Other photographs, logos and trademarks in the coursework sites belong to their respective owners. They were used for coursework and are not licensed for reuse.

## Licence

The code is released under the [MIT License](LICENSE). The written content, logo, PDF documents and project images are © Anakin Carroll, all rights reserved. [NOTICE.md](NOTICE.md) sets out exactly what the licence covers.
