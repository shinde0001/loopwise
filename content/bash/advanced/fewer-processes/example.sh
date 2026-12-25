#!/bin/bash
# The late report twice: with programs for each loan, and with Bash alone.
cat > before.sh <<'END'
tail -n +2 loans.csv | while IFS= read -r line; do
  name=$(echo "$line" | cut -d';' -f1 | tr '[:lower:]' '[:upper:]')
  days=$(echo "$line" | cut -d';' -f4)
  if (( days > 14 )); then echo "$name $days"; fi
done
END
cat > after.sh <<'END'
while IFS=';' read -r name _ _ days; do
  if (( days > 14 )); then echo "${name^^} $days"; fi
done < <(tail -n +2 loans.csv)
END

for script in before.sh after.sh; do
  strace -f -qq -e trace=execve -o p.txt bash "$script" > "$script.out"
  echo "$script: $(grep -c 'execve(' p.txt) programs"
done
cmp -s before.sh.out after.sh.out && echo "Both print the same report."
