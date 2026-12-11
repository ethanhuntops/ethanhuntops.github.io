# Sushil Bhojwani: Portfolio

Static site (HTML/CSS/JS, no build step). Open `index.html` in a browser to preview.

## Pictures: drop files at exactly these paths

| Slot | Path | Tips |
|---|---|---|
| Profile photo | `images/profile.jpg` | Portrait (4:5), at least 800×1000 px |
| OSCP badge | `images/certs/oscp.png` | Transparent PNG, square |
| CRTP badge | `images/certs/crtp.png` | Transparent PNG, square |
| CEH badge | `images/certs/ceh.png` | Transparent PNG, square |
| NielsenIQ logo | `images/logos/niq.png` | Square-ish, shown on white |
| Volkswagen logo | `images/logos/volkswagen.png` | |
| Accenture logo | `images/logos/accenture.png` | |
| Indusface logo | `images/logos/indusface.png` | |
| Securin logo | `images/logos/securin.png` | |

Each path currently holds a **dummy image** (silhouette, hexagon badge, initials logo).
Overwrite it with the real picture using the same filename and it shows up automatically.
If a file is deleted, the site falls back to a built-in placeholder, so nothing looks broken.
Using `.jpg`/`.webp` instead? Change the `src` in `index.html` to match.

## Publish on GitHub Pages

1. Create a repo (e.g. `<your-username>.github.io` for a root URL).
2. Push the contents of this `website` folder to it.
3. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `root`.

## Résumé download

`Sushil-Bhojwani-Resume.pdf` is a copy of the ATS résumé. Replace it when the résumé changes.
