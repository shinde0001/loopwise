#!/bin/bash
# run COMMAND...: in a dry run, show the command; otherwise run it.
run() {
  if [[ $dry == yes ]]; then
    printf 'would run:'
    printf ' %q' "$@"
    echo
  else
    "$@"
  fi
}

# The job, first as a dry run, then for real. Leave these lines as they are.
dry=yes
run mkdir -p archive
run mv "old/my notes.tmp" archive/
echo "after the dry run: $(ls old | wc -l) files in old"
dry=no
run mkdir -p archive
run mv "old/my notes.tmp" archive/
echo "after the real run: $(ls old | wc -l) files in old"
