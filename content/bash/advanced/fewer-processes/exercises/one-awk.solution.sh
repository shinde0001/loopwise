#!/bin/bash
cat > totals.sh <<'END'
awk -F';' 'NR > 1 { s[$1] += $4 } END { for (m in s) print m, s[m] }' loans.csv | sort
END

# The check: the same totals with at most 3 programs. Leave these lines as they are.
strace -f -qq -e trace=execve -o p.txt bash totals.sh
n=$(grep -c 'execve(' p.txt)
if (( n <= 3 )); then echo "few programs"; else echo "too many programs: $n"; fi
