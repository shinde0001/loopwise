#!/bin/bash
cat > counts.txt <<'END'
centre 1204
harbour 87
hill 312
END
echo '--- without widths:'
awk '{ print $1, $2 }' counts.txt
echo '--- with widths:'
printf '%-8s %6s\n' branch loans
awk '{ printf "%-8s %6d\n", $1, $2; sum += $2 } END { printf "%-8s %6d\n", "total", sum }' counts.txt
