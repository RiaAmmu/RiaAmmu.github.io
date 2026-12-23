# Ria Ammu Portfolio

This repository contains the source for the Ria Ammu portfolio and
MindWanderings blog, published through GitHub Pages.

## Repository layout

- `index.html` - portfolio page
- `Blogs/blogs.html` - blog page and the stored blog-post articles
- `Blogs/write.html` - browser-based blog editor
- `css/` - portfolio, blog, and editor stylesheets
- `js/` - page behavior and blog publishing scripts
- `images/` - portraits, project images, certificates, and awards
- `_config.yml` - Jekyll theme configuration

There is no build step or package manifest. The HTML, CSS, JavaScript, and
assets are served directly by GitHub Pages.

## Preview locally

Serve the repository root over HTTP rather than opening HTML files with
`file://`; the blog scripts use browser APIs and relative paths:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/`. The blog is at
`http://localhost:8000/Blogs/blogs.html`, and the editor is at
`http://localhost:8000/Blogs/write.html`.

## Edit the portfolio

- Update page content in `index.html`.
- Update portfolio styles in `css/style.css`.
- Update project behavior in `js/projects.js`.
- Replace `Ria Ammu.pdf` to change the downloadable resume, or update the link
  in `index.html` if the filename changes.

Keep asset and script names in sync with their `href` and `src` references in
the HTML.
