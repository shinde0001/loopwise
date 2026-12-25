#!/bin/bash
# Remove the temporary files in old. With -n, only show what would happen.
set -- -n
dry=no
while getopts n opt; do
  case $opt in
    n) dry=yes ;;
    *) exit 2 ;;
  esac
done

run() {
  if [[ $dry == yes ]]; then
    printf 'would run:'
    printf ' %q' "$@"
    echo
  else
    "$@"
  fi
}

for file in old/*.tmp; do
  run rm -- "$file"
done
echo "old still has $(ls old | wc -l) files"
