# MANOLO Workshop on Growing Neural Networks — website

Static site built with [Hugo](https://gohugo.io/) (v0.145, extended) and deployed to GitHub Pages.

## Editing

Most updates are one-line edits to a data file. You don't need to touch the templates.

| To change…                                   | Edit                                   |
|----------------------------------------------|----------------------------------------|
| Workshop date, venue, tagline, contact emails | `hugo.toml` → `[params]`               |
| Recordings (videos, slides, transcripts)   | `data/recordings.yaml` (empty = "coming soon" placeholder); slide PDFs in `static/slides/`, transcripts (Markdown) in `assets/transcripts/` |
| Programme / schedule                         | `data/schedule.yaml`                   |
| Invited speakers (and number still TBA)      | `data/speakers.yaml`                   |
| Organizers                                   | `data/organizers.yaml`                 |
| Footer logos                                 | `data/logos.yaml` + image files in `static/img/` |
| Page text                                    | `content/*.md`                         |

To add a confirmed speaker, add them to `data/speakers.yaml` and lower `tba` by one. Then set
`speaker: <key>` on their slot in `data/schedule.yaml`.

The workshop is over, so the short links shared beforehand (`/stream/`, `/register/`, `/submit/`,
`/questions/`, `/ask/`) no longer forward to forms. Each shows a notice pointing to the recordings
(`layouts/_default/ended.html`).

Footer logos are listed in `data/logos.yaml`, with image files in `static/img/`. If a file is missing,
its name is shown as plain text instead.

## Preview locally

```bash
hugo server
```

Then open http://localhost:1313/.

## Deploy

Pushing to `main` builds and publishes the site via `.github/workflows/hugo.yml`.
One-time setup on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The base URL is set automatically. For a custom domain, set it under Settings → Pages as well.
