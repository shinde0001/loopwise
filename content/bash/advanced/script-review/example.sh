#!/bin/bash
# Close the day: count the loans of one branch. Run by cron, as the account library.
set -euo pipefail
PATH=/usr/bin:/bin
umask 077

for tool in grep wc mktemp; do
  command -v "$tool" > /dev/null || { echo "missing: $tool" >&2; exit 1; }
done

printf '%s\n' 'hill Dune' 'park Emma' 'hill Emma' > loans.txt

branch=${1:-hill}
if [[ ! $branch =~ ^[a-z]+$ ]]; then
  printf 'refused: %q\n' "$branch" >&2
  exit 1
fi

work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
grep -- "^$branch " loans.txt > "$work/today.txt" || true
echo "$branch: $(wc -l < "$work/today.txt") loans"
