# Coconut Libtool website (Jekyll)

The redesigned Coconut Libtool website as a Jekyll site. Every page keeps its old address,
so existing links still work:

| Address | Page |
|---|---|
| `/` (and `/home`, which forwards to it) | Home |
| `/start-analyzing` | The two versions of the app, side by side, and how to cite |
| `/file-checker` | The File Checker, embedded |
| `/sample-files` | Example files |
| `/information/tutorial` | Webinar and written guides |
| `/information/updates` | Release notes |
| `/information/publications` | Papers, posters, reading list |
| `/information/data-privacy` | Data privacy and other free apps |
| `/about-us/meet-the-team` | The team |
| `/about-us/why-this-name` | The name, media coverage |
| `/contact-us` | Contact form (Formspree) |

## Run it on your computer

Needs Ruby 3.1 or newer.

```bash
bundle install
bundle exec jekyll serve      # then open http://127.0.0.1:4000
```

## Edit the content

Most text lives in `_data/`, so you rarely need to touch HTML:

| File | What it holds |
|---|---|
| `_data/analyses.yml` | The analyses: name, group, icon, menu line and the text of each one's page. Add an entry and its page (`/analyses/<slug>`), the menu and every count update on the next build (`_plugins/analysis_pages.rb`) |
| `_data/menu.yml` | The columns of the Analyses menu (each analysis picks one with `group:`) |
| `_data/stats.yml` | The four rolling figures (`count` is the number of analyses, then 6, 0, $0) |
| `_data/sources.yml` | The database table |
| `_data/faq.yml` | The questions and answers |
| `_data/footer.yml` | Footer link columns |
| `_data/navigation.yml` | The top bar and its menus |
| `_data/samples.yml` | The example files and their download links |
| `_data/updates.yml` | Release notes (add a new release at the top) |
| `_data/publications.yml`, `_data/readings.yml` | Publications and the reading list |
| `_data/team.yml` | The team; add photos to `assets/team/` and name them here |
| `_data/mentions.yml` | Media coverage |
| `_data/other_apps.yml` | Other free research apps |
| `_config.yml` | Site title, the app's address (`app_url`), `url` and `baseurl` |

The page itself is `index.html` (hero, app window, the four cards, citation);
the top bar is `_includes/nav.html`, the closing section and footer `_includes/footer.html`.
The home page's own CSS is `assets/css/home.css`; every other page uses `assets/css/pages.css`.
To add a page, copy one of the pages above: `layout: page` with `eyebrow`, `heading` and `lead`
in its front matter gives it the shared page header.

The contact form posts to the same Formspree form as the old site (`formspree.io/f/xgvpalen`).

Tool icons and the banner in `assets/coconut/` come from
github.com/manika-lamba/library-tools (MIT). Everything else in `assets/` is the
design kit the page was built with; leave it as is.

## Publish on GitHub Pages

1. Push this folder to a GitHub repository (branch `main`).
2. In the repository: Settings > Pages > Source: **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` builds and publishes on every push.
   It sets `baseurl` for you, so a project page at `USER.github.io/REPO` works.
4. For the custom domain, set `url: "https://www.coconut-libtool.com"` in `_config.yml`
   (this also turns on the canonical link) and add the domain under Settings > Pages.

## Still to supply

- The real Coconut Libtool logo (the top bar uses a simple placeholder mark).
- Team photos: square images in `assets/team/`, named in `_data/team.yml` (initials show until then).
- The title of the Illinois (IDEALS) poster in `_data/publications.yml`, marked `title_todo`.
- Database logos for the sources table, if you want them (only Scopus is included).
