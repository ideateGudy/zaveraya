#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 1 ]; then
  echo "Usage: $0 <path-to-raw-1080p-video>" >&2
  exit 1
fi

RAW="$1"
if [ ! -f "$RAW" ]; then
  echo "Error: Raw video not found at '$RAW'" >&2
  exit 1
fi

for cmd in ffmpeg ffprobe; do
  if ! command -v "$cmd" >/dev/null 2>&1; then
    echo "Error: '$cmd' is required but not installed." >&2
    exit 1
  fi
done

dims=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "$RAW" | tr -d '\r')
if [ "$dims" != "1920x1080" ]; then
  echo "Error: Source video '$RAW' must be 1920x1080, got '$dims'." >&2
  exit 1
fi

mkdir -p public/videos public/images

OUT_DESKTOP="public/videos/section.mp4"
OUT_MOBILE="public/videos/section-mobile.mp4"
POSTER_START="public/images/section-poster.jpg"
POSTER_END="public/images/section-poster-end.jpg"

echo "Encoding desktop section video -> $OUT_DESKTOP"
ffmpeg -y -i "$RAW" -an -vf "fps=30,scale=1600:-2" -c:v libx264 -preset slow -crf 26 \
  -g 1 -keyint_min 1 -sc_threshold 0 -bf 0 \
  -x264-params keyint=1:min-keyint=1:scenecut=0 \
  -pix_fmt yuv420p -movflags +faststart "$OUT_DESKTOP"

echo "Encoding mobile section video -> $OUT_MOBILE"
ffmpeg -y -i "$RAW" -an -vf "fps=30,scale=1080:-2" -c:v libx264 -preset slow -crf 28 \
  -g 1 -keyint_min 1 -sc_threshold 0 -bf 0 \
  -x264-params keyint=1:min-keyint=1:scenecut=0 \
  -pix_fmt yuv420p -movflags +faststart "$OUT_MOBILE"

verify_intra() {
  local file="$1"
  local types
  types=$(ffprobe -v error -select_streams v:0 -show_entries frame=pict_type -of csv=p=0 "$file" | tr -d ',\r' | sort | uniq -c)
  echo "Frame types for $file:"
  echo "$types"
  if echo "$types" | grep -vqE '^\s*[0-9]+\s+I$'; then
    echo "Error: Non-intra (P or B) frames found in '$file'!" >&2
    exit 1
  fi
}

verify_intra "$OUT_DESKTOP"
verify_intra "$OUT_MOBILE"

check_budget() {
  local file="$1"
  local max_bytes="$2"
  local label="$3"
  local size
  size=$(wc -c < "$file")
  if [ "$size" -gt "$max_bytes" ]; then
    echo "Error: $label ($file) is ${size} bytes, exceeding budget of ${max_bytes} bytes. Raise -crf slightly (e.g. +2) and re-run; never remove keyframe flags." >&2
    exit 1
  fi
  echo "Size OK for $label: ${size} bytes (budget <= ${max_bytes} bytes)"
}

check_budget "$OUT_DESKTOP" $((12 * 1024 * 1024)) "Desktop section"
check_budget "$OUT_MOBILE" $((5 * 1024 * 1024)) "Mobile section"

echo "Extracting start & end posters -> $POSTER_START, $POSTER_END"
ffmpeg -y -i "$OUT_DESKTOP" -frames:v 1 -q:v 2 "$POSTER_START"
ffmpeg -y -sseof -0.1 -i "$OUT_DESKTOP" -frames:v 1 -q:v 2 "$POSTER_END"

echo "Done: section video and posters ready."
