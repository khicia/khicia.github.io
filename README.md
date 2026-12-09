Hi!
# Portfolio

`index.html` contains the page layout, while longer content is kept in HTML
fragments under `sections/`:

- `sections/projects.html` contains project entries.
- `sections/achievements.html` contains achievements and recognitions.
- `sections/experience.html` contains leadership and extracurricular entries.

`js/sections.js` inserts the fragments into the page. Projects are presented
as a horizontal bento-card carousel with website previews, aligned titles and
technology stacks, arrows, and indicators. Each project’s full details open in
a side drawer.

Run the site through a local web server when developing, since browsers do not allow
`fetch()` to load these files from a `file://` URL. GitHub Pages serves the
files over HTTP automatically.