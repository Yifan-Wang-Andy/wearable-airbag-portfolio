# Knee Airbag Portfolio

Team 02’s project portfolio for a wearable knee airbag. The site covers the design, assembly sequence, and bench tests.

[Visit the live portfolio](https://wearable-airbag-design-portfolio.smokylight128.chatgpt.site)

## Run locally

Open `dist/index.html` in a browser. To serve the same files over HTTP, run this command from the repository root and visit `http://localhost:8000`.

```sh
python3 -m http.server 8000 --directory dist
```

## Update the portfolio

- Edit the project text, assembly notes, and media captions in `dist/index.html`.
- Update the layout in `dist/style.css`. The media tabs and video players are implemented in `dist/media.js`.
- For photos and CAD renderings, replace the relevant figure’s empty `.blank` element with an image, add descriptive alt text, and remove its pending label.
- For a video, set the figure’s `data-video-src` to a playable MP4 or WebM URL, or a relative path under `dist/`. The player appears when a source is present.

## Publish

Serve `dist/` as the web root on a static host. The site has no package dependencies or build step.
