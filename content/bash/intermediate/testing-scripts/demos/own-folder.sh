#!/bin/bash
work=$(mktemp -d) || exit 1
trap 'rm -rf "$work"' EXIT
printf 'Amara\nLuis\n' > "$work/list.txt"
: > "$work/empty.txt"
printf 'Ann Lee\n' > "$work/name with space.txt"
for file in "$work"/*.txt; do
  echo "${file##*/}: $(grep -c . "$file")"
done
