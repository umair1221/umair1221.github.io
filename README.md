# umair1221.github.io

Personal academic homepage of Umair Nawaz. Plain HTML/CSS/JS with no build step.

## Updating content

| What | Where |
|---|---|
| News items | `assets/js/data.js` → `NEWS` (newest first) |
| Papers, links, `featured` flag (card vs. one line), summaries | `assets/js/data.js` → `PUBS` |
| Citation count / h-index, "last updated" | `assets/js/data.js` → `SITE` |
| Bio, research, experience, service, honors | `index.html` |
| CV PDF | replace `assets/docs/Umair_Nawaz_CV.pdf` |
| Paper figures | 16:10 image in `assets/thumbs/`, set `thumb: "file.jpg"` |
| Video strip | `assets/video/` (mp4 + jpg poster with the same name) |

## Preview locally

```bash
python3 -m http.server 8000
```

## Deploy

Public GitHub repository named `umair1221.github.io`, branch `main`, served by GitHub Pages from `/ (root)`.
