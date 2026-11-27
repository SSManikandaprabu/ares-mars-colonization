#!/usr/bin/env bash
# ARES Mobile Image Sequences Extractor
# Extracts 72 optimized WebP frames per clip into /public/seq/clip-$i/frame-*.webp

set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VIDEO_DIR="$ROOT/public/video"
SEQ_DIR="$ROOT/public/seq"

for i in 1 2 3 4 5; do
  IN="$VIDEO_DIR/clip-$i.mp4"
  [ ! -f "$IN" ] && IN="$VIDEO_DIR/clip-$i-raw.mp4"
  OUT_DIR="$SEQ_DIR/clip-$i"

  if [ -f "$IN" ]; then
    echo "Extracting frames for Clip $i into $OUT_DIR..."
    mkdir -p "$OUT_DIR"
    # 72 frames across 8s video => ~9 fps
    ffmpeg -y -i "$IN" -vf "fps=9,scale=960:-1" -c:v libwebp -quality 80 "$OUT_DIR/frame-%03d.webp"
  fi
done

echo "Sequence extraction complete."
