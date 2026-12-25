#!/bin/bash
cat > check.sh <<'END'
while IFS= read -r name; do
  if grep -q "^$name$" members.txt; then
    echo "$name: member"
  else
    echo "$name: unknown"
  fi
done
END

# check.sh reads the names from standard input. Count its steps for each line.
bash check.sh
