Hi!
# Portfolio

`index.html` contains the page layout, while longer content is kept in HTML
fragments under `sections/`:

- `sections/projects.html` contains project entries.
- `sections/achievements.html` contains achievements and recognitions.
- `sections/experience.html` contains leadership and extracurricular entries.

The fragments are inserted into the page by `js/sections.js`. Run the site
through a local web server when developing, since browsers do not allow
`fetch()` to load these files from a `file://` URL. GitHub Pages serves the
files over HTTP automatically.