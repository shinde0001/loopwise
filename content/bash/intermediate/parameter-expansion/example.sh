#!/bin/bash
# Make copies of the room photos with tidy names
target="${1:-copies}"
mkdir "$target"
for path in photos/room-*.jpg; do
  name="${path##*/}"
  base="${name%.jpg}"
  cp "$path" "$target/${base/-/_}-old.jpg"
done
ls "$target"
