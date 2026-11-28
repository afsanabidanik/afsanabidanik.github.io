# MD Afsan Abid - Portfolio Website

This ZIP contains the complete latest website: HTML, CSS, JavaScript, locally hosted fonts, profile photo, CV, and all five certificates with previews.

## Open the website

Extract the ZIP and open `index.html` in your browser.

For local development and clipboard features, start a local web server from this folder:

```sh
python3 -m http.server 8000
```

On Windows, you can also use `py -m http.server 8000`.
Open http://localhost:8000 in your browser. Stop the server with Ctrl+C.

No npm installation, build command, API key, or backend is needed.

## Files

- `index.html`: page content, project cards, and certificate gallery
- `styles.css`: desktop and mobile styling
- `app.js`: navigation, project filters, dialogs, and copy actions
- `assets/`: fonts, profile photo, CV, certificate originals, and previews
- `assets/certificates.json`: certificate metadata; keep the matching content in `index.html` and `app.js` in sync when editing

## Latest update: redesign

- New layout inspired by the pengvil.github.io academic template: sticky bar, hero with three buttons, stacked sections, click-a-skill
- New blue palette with light and dark themes (the sun/moon button remembers your choice)
- APA 7 formatting for the publication and each certificate, with a hanging indent, plus Copy reference and Copy in-text citation buttons
- Sections: About, Experience, Projects, Publications, Skills, Certificates & Honors, References, Contact
- Fully responsive, with a mobile menu below 1020px

- Hero now links to LinkedIn and GitHub; education shows 2024–present
- Projects are open cards with a preview image, description, tags, and links. The previews in `assets/projects/` are illustrations: replace them with real screenshots (same file names, or update the `src` in `index.html`)

## Earlier changes

- Original code-card hero design restored
- Profile photo placed in the About section
- Expanded Java ATM Management System description
- Phitron DSA certificate issue date corrected to 9 March 2026

## Host the website

Upload this folder's contents to a static website host, with `index.html` at the published root. All required website assets are included.

If you use a different domain, update `og:url` in `index.html`.

Contact buttons open the visitor's email app. There is no contact-form backend. Copy buttons require a secure context such as HTTPS or localhost.

The original CV and certificate files are included unchanged. Project illustrations are decorative artwork, not application screenshots.
