# Sentira

Marketing site for **Sentira** — an AI consultancy (strategy, engineering, adoption).
Static site, zero build step, zero dependencies. Deploys anywhere that serves static files.

Intended domain: **sentira.si** (in registration).

## Structure

```
.
├── site/
│   ├── assets/
│   │   ├── favicon.svg
│   │   ├── sentira-data-flow.svg # animated operational-AI hero diagram
│   │   ├── hero-nobg.png # retained previous hero image
│   │   ├── hero.jpg      # retained source image
│   │   ├── og.svg        # social share image
│   │   ├── sentira-security-layers.svg # animated cyber security hero diagram
│   │   └── og-cyber-security.png # cyber security share image
│   ├── cyber-security/   # /cyber-security/ page with its own CSS and JS
│   ├── index.html        # single-page site and copy
│   ├── main.js           # navigation and scroll interactions
│   ├── netlify.toml      # deployment and response headers
│   ├── robots.txt
│   ├── sitemap.xml
│   └── styles.css        # design system and responsive layout
├── .gitignore
└── README.md
```

## Run locally

Any static server works. For example:

```bash
python3 -m http.server 8080 --directory site
# open http://localhost:8080
```

## Deploy to Netlify

**Option A — CLI (fastest):**

```bash
cd site
npx netlify-cli deploy --dir . --prod
```

First run opens a browser to authenticate and lets you create/link a site.

**Option B — Drag & drop:** zip or drag the `site` folder into
https://app.netlify.com/drop.

**Option C — Git:** push the repo and connect it in Netlify. Build command: _none_.
Base directory: `site`. Publish directory: `.`.

## Connect the domain

Once `sentira.si` is active, in Netlify → Domain settings → add custom domain,
then point the registrar's nameservers (or a CNAME/A record) at Netlify.
Netlify provisions HTTPS automatically.

## Editing

Homepage text lives in `site/index.html`; the cyber security page is
`site/cyber-security/index.html`. Link straight to one situation with its panel
ID, for example `/cyber-security/#p-server`.

Both pages include the Cloudflare Web Analytics tag. Keep it when editing.
 Colors and spacing are CSS variables at the
top of `site/styles.css` (`--grad`, `--bg`, `--text`, etc.).

The hero diagram is a self-contained SVG using CSS-animated data signals. It follows the site's blue/cyan palette and becomes static when `prefers-reduced-motion: reduce` is enabled. No animation library or build step is required.
