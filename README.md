# Winter Engine

A weekly training card for two people training together: machine-based gym sessions and runs, with starting weights, form cues and done ticks (saved in the browser).

Static site, no build step, deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

## Layout

```
index.html, week-2.html, week-3.html   one thin page per week: header text, rules/review sections, <body data-week="week-N">
assets/css/main.css                     all styles, shared by every page
assets/js/app.js                        renderer: week strip, session view, done ticks
assets/js/weeks/week-N.js               a week's data: days, sessions, exercises, runs (no markup)
```

`app.js` reads `data-week` from `<body>` and imports `assets/js/weeks/<that id>.js`.

## Adding a week

1. Copy the last `assets/js/weeks/week-N.js` to `week-N+1.js`, give it a new `storageKey`, and edit the days and sessions. A gym session is `type: "gym"` with `exercises`; a run is `type: "run"` with `timeline`, `steps` and an optional `note`. `isNew: true` puts a "new" badge on an exercise.
2. Copy the last `week-N.html`, set `<body data-week="week-N+1">`, and update the title, header text and navigation links.
3. Add a "next" link on the previous week's page.

## Running it locally

The pages use ES modules, which browsers refuse to load from `file://`. Serve the folder instead, for example:

```
npx serve .
```

## First-time setup

In the repository on GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. After that, every push to `main` publishes the site at `https://<user>.github.io/winter-engine/`.
