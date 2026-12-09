#!/usr/bin/env bash
# Builds web-ready media from raw screen recordings in the project root.
#   - public/videos/<slug>.mp4            full walkthrough (1280px, H.264 CRF 30, AAC 96k, faststart)
#   - public/videos/previews/<slug>.mp4   8-second silent loop for card hover previews (720px)
#   - public/images/projects/<slug>.webp  poster frame (1600px)
#
# Usage: bash scripts/media.sh                  (needs ffmpeg on PATH, or FFMPEG=/path/to/ffmpeg)
#        bash scripts/media.sh medibot codeloop (only these slugs)
set -euo pipefail

FF="${FFMPEG:-ffmpeg}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public"
mkdir -p "$OUT/videos/previews" "$OUT/images/projects"

# slug | raw file (project root) | preview start (s) | poster time (s) | extra poster filter | filter for every output
# Times were picked from timestamp-labelled frame sheets. MediBot's poster crops the browser chrome.
# Smart Farm Advisor was recorded letterboxed (48px black bars), so all of its outputs are cropped to 1920×984.
JOBS="greencart|GreenCart-Fatima-Muhammad-hanif.mp4|0|64||
medibot|Medibot-Fatima-Muhammad-Hanif-Project.mp4|68|56|crop=in_w:trunc(in_h*0.855/2)*2:0:trunc(in_h*0.145/2)*2,|
regiclass|RegiClass-Fatima-Muhammad-Hanif.mp4|78|0||
vogue-ai|Vogue-AI-Fatima-Muhammad-Hanif-Project.mp4|130|1||
smart-farm-advisor|SmartFarmAdvisor-Fatima-Muhammad-Hanif.mp4|27|45||crop=1920:984:0:48,
reconciliation-review|ReconciliationReview-Fatima-Muhammad-Hanif.mp4|88|72||
literature-mapper|LiteratureMapper-Fatima-Muhammad-Hanif.mp4|108|111||
codeloop|CodeLoop-Fatima-Muhammad-Hanif.mp4|62|80||
tracalo-ai|TracaloAI-Fatima-Muhammad-Hanif.mp4|16|37||crop=2288:1080:116:0,"

ONLY=" $* "

echo "$JOBS" | while IFS='|' read -r slug file pstart poster pfilter vfilter; do
  [ "$ONLY" != "  " ] && [[ "$ONLY" != *" $slug "* ]] && continue
  in="$ROOT/$file"
  [ -f "$in" ] || { echo "skip $slug (missing $file)"; continue; }

  "$FF" -nostdin -v error -y -ss "$poster" -i "$in" -frames:v 1 -vf "${vfilter}${pfilter}scale=1600:-2" -c:v libwebp -quality 82 \
    "$OUT/images/projects/$slug.webp"

  "$FF" -nostdin -v error -y -ss "$pstart" -t 8 -i "$in" -an -vf "${vfilter}scale=720:-2,fps=24" \
    -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p -movflags +faststart \
    "$OUT/videos/previews/$slug.mp4"

  "$FF" -nostdin -v error -y -i "$in" -vf "${vfilter}scale=1280:-2" \
    -c:v libx264 -preset slow -crf 30 -maxrate 1400k -bufsize 2800k -pix_fmt yuv420p \
    -c:a aac -b:a 96k -movflags +faststart \
    "$OUT/videos/$slug.mp4"

  printf 'done %s\n' "$slug"
done
