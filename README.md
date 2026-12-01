# Creative Commons Canada website

A small website that is fast, private and easy to edit. It is built with Eleventy 3.1.2, hosted on GitHub Pages and edited with Pages CMS (https://app.pagescms.org).

- No JavaScript, no cookies, no tracking, no web fonts and no third-party requests.
- Light and dark mode, strong focus styles, and a high-contrast option.
- Every piece of wording can be edited in Pages CMS.
- The look: black and white, bold system fonts, square corners and thick lines, with the four Creative Commons brand colours (orange, gold, green, blue) as accents. It uses no CC or Mozilla logos.

This site was made from the template in `../site-template`. Its `use-guide.md` explains every step and the principles behind them.

## Where things are

- Colours: the top of `src/css/style.css` (light and dark blocks).
- Menu: `src/_data/nav.json`.
- Site name, footer, Zulip link and Web3Forms key: `src/_data/site.json`. Keep `url` equal to the live address, with no slash at the end.
- Home page wording and videos: `src/index.md`. Videos are links, not embeds. A video with no address is hidden.
- Images: upload in Pages CMS to `src/media`. Resize photos to 1600 px wide or less and under 300 KB first, and describe each one in its alt text. The deploy stops if any file is over 300 KB.
- Each page's layout, title and address live in the `.11tydata.json` file beside it.
- Deploying: `.github/workflows/deploy.yml` sets `PATH_PREFIX` to `/repo-name/`. For a custom domain, change it to `/`.
- The Content Security Policy is in `src/_includes/base.njk`.

## Site brief

- Purpose: help people in Canada connect with Creative Commons Canada and the wider CC community.
- Main audience: creators, educators, librarians and open-culture people in Canada.
- Top tasks: contact us, join the community on Zulip, and learn to share or find CC-licensed work.
- What this site will not have: a news feed, a newsletter pop-up, analytics or embeds.
- Personal data collected: an email address, a message and an optional name, through the contact form. It is used only to reply. The retention period is still to be decided.
- Outside services: Web3Forms for the contact form, and a Google Form for the Zulip sign-up (it is a link, and it is disclosed on "About this site").

## Decisions log

| Date | Change | Why | Effect on privacy, weight or accessibility |
|------|--------|-----|--------------------------------------------|
|      | Zulip sign-up linked as a Google Form | It is the sign-up CC uses | Labelled as a Google Form, and disclosed on "About this site" |
|      | Fraunces font removed | Use system fonts | One less download |
|      | Restyled in CC brand colours, black and white, square shapes | Look like a partner of Creative Commons and Mozilla | No change in weight; all text colours pass 4.5:1 |
|      | Videos from the old site added as links | Keep them on the home page without scripts or embeds | Nothing loads from YouTube or Vimeo |
|      | File-size check added to the deploy | Stop large uploads going live | Keeps pages light |

## Record

- Repository address: https://github.com/KGriffK/cc-ca-temp
- Live address: https://kgriffk.github.io/cc-ca-temp (to confirm once live)
- Web3Forms inbox: gryphonloubier@gmail.com
- Editors: KGriffK
- Domain registrar and renewal date: none yet
- Next review date:
