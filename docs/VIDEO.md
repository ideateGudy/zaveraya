# Scroll-Scrubbed Video Pipeline

ZAVÉRAYA uses **two** pinned scroll-scrubbed videos:
1. **Hero** (`reference/hero-raw.mp4`) → `public/videos/hero.mp4` + `public/videos/hero-mobile.mp4`
2. **Showcase** (`reference/section-raw.mp4`) → `public/videos/section.mp4` + `public/videos/section-mobile.mp4`

## 1. Source Requirement

- Both raw videos **must be 1920×1080 (1080p)**, never 720p, and ~6 seconds long with audio disabled or stripped.
- Both encode scripts validate dimensions with `ffprobe` and fail immediately if the source is not `1920x1080`.

## 2. Why All-Intra Encoding

Normal H.264 uses P-frames and B-frames that depend on previous or future frames. When a user scrolls **backward**, the browser has to decode from the nearest preceding keyframe, causing visible stutter or stalls.

Encoding **100% intra-frames (`I`-frames only)** makes every frame an independent keyframe, so forward and backward scrubbing is instant and deterministic.

## 3. Exact Encode Commands

### Desktop (`1600px` wide, budget `<= 12 MB`)
```bash
ffmpeg -y -i RAW.mp4 -an -vf "fps=30,scale=1600:-2" -c:v libx264 -preset slow -crf 26 \
  -g 1 -keyint_min 1 -sc_threshold 0 -bf 0 \
  -x264-params keyint=1:min-keyint=1:scenecut=0 \
  -pix_fmt yuv420p -movflags +faststart OUT.mp4
```

### Mobile (`1080px` wide, budget `<= 5 MB`, shown below `768px`)
```bash
ffmpeg -y -i RAW.mp4 -an -vf "fps=30,scale=1080:-2" -c:v libx264 -preset slow -crf 28 \
  -g 1 -keyint_min 1 -sc_threshold 0 -bf 0 \
  -x264-params keyint=1:min-keyint=1:scenecut=0 \
  -pix_fmt yuv420p -movflags +faststart OUT-mobile.mp4
```

### Verification (zero P/B frames)
```bash
ffprobe -v error -select_streams v:0 -show_entries frame=pict_type -of csv=p=0 OUT.mp4 | sort | uniq -c
```
Expected output: a single line showing only `I` frames (e.g. `179 I`).

## 4. Outputs & Posters

- Hero:
  - `public/videos/hero.mp4` (desktop, `<= 12 MB`)
  - `public/videos/hero-mobile.mp4` (mobile, `<= 5 MB`)
  - `public/images/hero-poster.jpg` (first frame — preloaded in `<head>`)
  - `public/images/hero-poster-end.jpg` (last frame — used for `prefers-reduced-motion` and error fallback)
- Showcase (encoded at T9):
  - `public/videos/section.mp4` (desktop, `<= 12 MB`)
  - `public/videos/section-mobile.mp4` (mobile, `<= 5 MB`)
  - `public/images/section-poster.jpg` (first frame)
  - `public/images/section-poster-end.jpg` (last frame)

## 5. How to Re-encode

```bash
bash scripts/encode-hero.sh reference/hero-raw.mp4
bash scripts/encode-section.sh reference/section-raw.mp4
```

## 6. Troubleshooting

- **Choppy backward scrub:** The video is not all-intra (`I`-frame only). Re-run the encode script and confirm `ffprobe ... | sort | uniq -c` prints only `I`.
- **Blurry on high-DPI portrait phones:** Ensure mobile uses `scale=1080:-2` (not `720` or `640`) and `gsap.matchMedia()` selects `*-mobile.mp4` below `768px`.
- **File exceeds size budget:** Raise `-crf` slightly (e.g. `26 -> 28` for desktop, `28 -> 30` for mobile). **Never** remove `-g 1`, `-bf 0`, or `-x264-params keyint=1:min-keyint=1:scenecut=0`.
