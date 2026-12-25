#!/bin/bash
cat > one.sh <<'END'
wc -l < loans.csv
END
cat > loop.sh <<'END'
while IFS= read -r line; do
  echo "$line" | cut -d';' -f1
done < loans.csv
END

for script in one.sh loop.sh; do
  strace -f -qq -e trace=execve -o programs.txt bash "$script" > /dev/null
  echo "$script started $(grep -c 'execve(' programs.txt) programs"
done
