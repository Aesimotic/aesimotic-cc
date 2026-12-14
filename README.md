# aesimotic.cc

Source for [aesimotic.cc](https://aesimotic.cc/), the portfolio of Anakin Carroll.

It is a static site: plain HTML, CSS and a little JavaScript, with no build step. Cloudflare serves the `aesimotic_cc/` folder as it is, using the settings in `wrangler.jsonc`.

## What is where

| Path                                  | What it is                                                          |
| ------------------------------------- | ------------------------------------------------------------------- |
| `aesimotic_cc/index.html`             | The portfolio page                                                  |
| `aesimotic_cc/ixtokens.css`           | Design tokens: every colour, font size and spacing value            |
| `aesimotic_cc/ixstyling.css`          | Page styles. Uses the tokens only, written mobile-first.            |
| `aesimotic_cc/ixscript.js`            | Highlights the current menu item. The page works without it.        |
| `aesimotic_cc/404.html`               | Page shown for addresses that do not exist                          |
| `aesimotic_cc/_headers`               | Security and caching headers                                        |
| `aesimotic_cc/assets/`                | Project images and PDFs                                             |
| `aesimotic_cc/iximages/`              | Logo, icons and the social sharing image                            |
| `aesimotic_cc/coursework-banner.js`   | The "back to portfolio" bar shown on the coursework sites           |
| `aesimotic_cc/energy-drinks/` etc.    | Coursework websites, kept as they were built                        |

## Preview on your computer

```bash
npx wrangler dev
```

Then open the address it prints. This behaves the same way as the live site, including the 404 page and headers.

## Making changes

- **Change a colour or size:** edit `ixtokens.css`. Do not put raw colours or pixel sizes in `ixstyling.css`.
- **Add a project:** copy an `<article class="card project">` block in `index.html`, change the text, and add an 800x500 WebP image to `assets/thumbs/`.
- **Add a page to the sitemap:** edit `aesimotic_cc/sitemap.xml`.
- Do not publish documents that show a student ID, a teacher's name or contact details, or anyone's real personal information.

## Checks worth running before publishing

- Every image has `alt` text, and there is one `h1` on the page.
- The page has no sideways scrolling at 360px wide.
- You can reach every link with the Tab key and see where the focus is.
- The browser console shows no errors.
