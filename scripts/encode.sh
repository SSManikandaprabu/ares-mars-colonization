#!/usr/bin/env bash
# ARES Video Re-encoding Script for ultra-smooth scrub
# - H.264 MP4 with keyframe every 6 frames (-g 6) and faststart for instantaneous seeking
# - WebM VP9 with matching keyframe interval
# - High-res poster frame at t=0s

set -e
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VIDEO_DIR="$ROOT/public/video"

mkdir -p "$VIDEO_DIR"

for i in 1 2 3 4 5; do
  IN="$VIDEO_DIR/clip-$i-raw.mp4"
  OUT_MP4="$VIDEO_DIR/clip-$i.mp4"
  OUT_WEBM="$VIDEO_DIR/clip-$i.webm"
  POSTER="$VIDEO_DIR/clip-$i-poster.jpg"

  if [ -f "$IN" ]; then
    echo "Encoding Clip $i..."
    # MP4 H.264 - fast seeking with keyframe interval of 6 frames
    ffmpeg -y -i "$IN" -c:v libx264 -crf 23 -preset medium -g 6 -keyint_min 6 -sc_threshold 0 -an -movflags +faststart "$OUT_MP4"
    # WebM VP9
    ffmpeg -y -i "$IN" -c:v libvpx-vp9 -crf 30 -b:v 0 -g 6 -keyint_min 6 -an "$OUT_WEBM"
    # Poster frame
    ffmpeg -y -ss 00:00:00.500 -i "$IN" -vframes 1 -q:v 2 "$POSTER"
  fi
done

echo "Video encoding complete."
