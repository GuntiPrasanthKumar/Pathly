# Pathly

Interactive career guidance for Indian students after Class 10. Explore study paths, entrance exams, career options and resources, then download or print a personalised roadmap as a PDF.

## Run locally

Serve the folder with any static web server. For example, with Python installed:

```bash
python -m http.server 8000
```

Open http://localhost:8000 in your browser.

## Publish with GitHub Pages

This repository includes a GitHub Actions workflow that deploys the site when changes are pushed to the main branch. In repository Settings → Pages, select GitHub Actions as the source. Run the Deploy to GitHub Pages workflow from Actions if needed.

## Project structure

- index.html and CSS files provide the interface.
- data.js, catalog.js and resources.js contain pathways and study resources.
- planner.js, app.js and journey.js handle selections and roadmaps.
- pdf.js generates downloadable PDFs in the browser.
- assets contains local visual assets.

Admission rules, exam dates and available courses can change. Check the linked official notices before applying.
