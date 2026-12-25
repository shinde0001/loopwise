#!/bin/bash
cat > upper.sh <<'END'
while IFS= read -r line; do
  echo "$line" | tr '[:lower:]' '[:upper:]' > /dev/null
done
END

for n in 10 100 200; do
  seq "$n" > input.txt
  strace -f -qq -e trace=execve -o programs.txt bash upper.sh < input.txt
  echo "$n lines: $(grep -c 'execve(' programs.txt) programs"
done
