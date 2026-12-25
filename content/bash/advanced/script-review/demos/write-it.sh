#!/bin/bash
branch=${1:-hill}
printf '%s\n' 'hill Dune' 'park Emma' 'hill Emma' > loans.txt
grep -c "^$branch " loans.txt > /tmp/count.txt
echo "$branch: $(< /tmp/count.txt) loans"
