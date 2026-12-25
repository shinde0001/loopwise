#!/bin/bash
cat > kinds.sh <<'END'
while IFS= read -r line; do
  kind=$(echo "$line" | cut -d';' -f3)
  echo "$kind"
done < loans.csv
END

# Count the programs that kinds.sh starts, and print only the count line.
strace -f -qq -e trace=execve -o programs.txt bash kinds.sh > /dev/null
echo "Programs started: $(grep -c 'execve(' programs.txt)"
