#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
for variant in desktop mobile; do
  input="public/build-$variant.mp4"
  target="public/frames/$variant"
  mkdir -p "$target"
  if [ "$variant" = desktop ]; then count=280; width=1920; quality=82; else count=120; width=720; quality=70; fi
  duration=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$input")
  ffmpeg -y -i "$input" -vf "fps=$count/$duration,scale=$width:-2:flags=lanczos" -frames:v "$count" -c:v libwebp -quality "$quality" "$target/%04d.webp"
  test -s "$target/$(printf '%04d' "$count").webp"
done
