#!/bin/bash
dry=yes
run() {
  if [[ $dry == yes ]]; then printf 'would run:'; printf ' %q' "$@"; echo; else "$@"; fi
}

run echo "cleaned 2 files" > night.log
echo "The screen showed nothing. But night.log now exists and holds:"
cat night.log
