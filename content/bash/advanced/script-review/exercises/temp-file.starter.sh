#!/bin/bash
printf '%s\n' 'hill Dune' 'park Emma' 'hill Emma' > loans.txt

close_day() {
  tmp=/tmp/library-report.txt
  grep -- '^hill ' loans.txt > "$tmp"
  echo "hill: $(wc -l < "$tmp") loans"
  echo "$tmp" > last-tmp.txt
}
( close_day )

# The review. Leave these lines as they are.
[[ $(< last-tmp.txt) == /tmp/library-report.txt ]] && echo "fixed name: anybody could prepare it"
[[ -e $(< last-tmp.txt) ]] && echo "left behind: $(< last-tmp.txt)"
true
