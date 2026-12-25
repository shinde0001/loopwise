#!/bin/bash
cat > tidy.sh <<'END'
while IFS= read -r line; do
  echo "$line" | cut -d';' -f2 | tr '[:lower:]' '[:upper:]'
done
END
seq 20 | sed 's/.*/row;item &;x/' > rows.txt

# Count the programs of tidy.sh for the first 10 and the first 20 lines of rows.txt.
declare -A programs
for n in 10 20; do
  head -n "$n" rows.txt > input.txt
  strace -f -qq -e trace=execve -o p.txt bash tidy.sh < input.txt > /dev/null
  programs[$n]=$(grep -c 'execve(' p.txt)
  echo "$n lines: ${programs[$n]} programs"
done
echo "per extra line: $(( (programs[20] - programs[10]) / 10 ))"
