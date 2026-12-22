#!/bin/bash
# Build the list in a work folder, and always remove the folder.
set -euo pipefail

work=work
cleanup() {
  rm -rf "$work"
  echo "work folder removed"
}
mkdir "$work"
trap cleanup EXIT
sort members.txt > "$work/sorted.txt"
head -n 2 "$work/sorted.txt"
