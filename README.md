# crismirands.github.io

Personal website, built with [Jekyll](https://jekyllrb.com/). GitHub Pages builds it automatically
on every push to the default branch; there is nothing to run.

## Editing

| To change…                     | Edit                                   |
| ------------------------------ | -------------------------------------- |
| News                           | `_data/news.yml` (newest first)        |
| How many news items on home    | `news_on_homepage` in `_config.yml` (rest go to `/news.html`) |
| Experience timeline            | `_data/experience.yml` (newest first)  |
| Profile links (Scholar, etc.)  | `_data/links.yml`                      |
| Menu                           | `_data/navigation.yml`                 |
| Email, site title, description | `_config.yml`                          |
| Bio, photos, contact text      | `index.html`                           |
| Publications (Research page)   | `_data/publications.yml`               |
| Header / footer / `<head>`     | `_includes/` and `_layouts/default.html` |
| Styles                         | `style.css`                            |

### Adding a publication

Add an entry at the right place in `_data/publications.yml` (newest first). The file's header
explains every field. Thumbnails go in `pics/research/`:

- an image (`.webp`, `.jpg` or `.png`, about 800px wide), or
- a short silent clip (`.mp4`, plays like a GIF) plus a `.jpg` with the same name as its poster frame.

Entries without `media` get a small tile pattern instead.

Give each paper a few `tags` (e.g. `tags: [tactile, active perception]`) so the filter buttons on
the Research page work. The buttons, their order and the matching Interests links on the homepage are set by
`publication_tags` in `_config.yml`; to add a new topic, add it there (a short `tag` and a longer
`label`) and use the same tag name in the papers. A filtered view can be linked
directly, e.g. `projects.html#tactile`.

## Previewing locally (optional)

Needs Ruby. Then:

```sh
bundle install
bundle exec jekyll serve
```

and open http://localhost:4000.
