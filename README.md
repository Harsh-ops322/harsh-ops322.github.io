# Portfolio

Static portfolio site for Harsh Singh. Plain HTML, CSS and JavaScript, so there is nothing to install or build.

## View it

```
cd ~/Documents/portfolio
python3 -m http.server 8080
```

Open http://localhost:8080. Opening `index.html` directly also works.

## Files

| Path | What it holds |
|---|---|
| `index.html` | All the content: hero, approach, client work, projects, experience, about, contact. |
| `assets/styles.css` | Design tokens at the top (`:root`) and every component style. |
| `assets/main.js` | Rotating hero word, scroll reveal, project filters, mobile menu, announcement bar. |
| `assets/favicon.svg` | Tab icon. |
| `assets/Harsh_Singh_AI_Engineer_Resume.pdf` | The file behind the Download CV button. Replace it when the CV changes. |

## Editing

- A project is one `<article class="project">` block in `index.html`. Copy one, change the text and links. Its `data-cat` values (`agents`, `backend`, `fullstack`, `data`) decide which filter shows it.
- Client engagements are the `<article class="card">` blocks under the Client work section.
- Colours, fonts and radius are the CSS variables in `:root` at the top of `styles.css`.
- Words that rotate in the hero are the `words` array in `main.js`.

## Deploy

Any static host works. Push the folder to a GitHub repository and turn on GitHub Pages, or drag the folder into Netlify or Vercel. No build command and no output directory setting is needed; the root is the site.
