#!/bin/bash
cat > per-kind.sh <<'END'
for kind in history novel poetry science; do
  echo "$kind $(grep -c ";$kind;" loans.csv)"
done
END
cat > one-pass.sh <<'END'
awk -F';' 'NR > 1 { n[$3]++ } END { for (k in n) print k, n[k] }' loans.csv | sort
END

for script in per-kind.sh one-pass.sh; do
  strace -f -qq -e trace=execve -o p.txt bash "$script" > "$script.out"
  echo "$script: $(grep -c 'execve(' p.txt) programs"
done
cat one-pass.sh.out
