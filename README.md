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

## Manage blog posts

Blog posts are stored as `.post` articles in `Blogs/blogs.html`. The in-browser
editor in `Blogs/write.html` reads and updates that file through the GitHub
Contents API. To publish or edit a post:

1. Open the editor.
2. Paste a GitHub fine-grained personal access token with read and write
   contents access to `RiaAmmu/RiaAmmu.github.io`.
3. Optionally choose **Remember the token on this device** to store it in
   browser `localStorage`.
4. Use **Preview**, **Publish**, or **Load my posts** to preview, add, edit,
   or delete posts.

The token is only sent to `api.github.com` and is not stored in the repository.
Draft text and the remembered token are kept in browser `localStorage`.

To edit posts manually, preserve each article's `data-slug` value and keep the
cover, summary, tags, and `.full` article body within the existing `.post`
structure.
