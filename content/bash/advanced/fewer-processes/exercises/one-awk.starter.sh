#!/bin/bash
cat > totals.sh <<'END'
for member in $(tail -n +2 loans.csv | cut -d';' -f1 | sort -u); do
  total=$(grep "^$member;" loans.csv | awk -F';' '{ s += $4 } END { print s }')
  echo "$member $total"
done
END

# The check: the same totals with at most 3 programs. Leave these lines as they are.
strace -f -qq -e trace=execve -o p.txt bash totals.sh
n=$(grep -c 'execve(' p.txt)
if (( n <= 3 )); then echo "few programs"; else echo "too many programs: $n"; fi
