#!/bin/bash
cat > titles.sh <<'END'
tail -n +2 loans.csv | while IFS= read -r line; do
  title=$(echo "$line" | cut -d';' -f2)
  echo "$title"
done
END

# The check: run titles.sh and count its programs. Leave these lines as they are.
strace -f -qq -e trace=execve -o p.txt bash titles.sh
echo "programs: $(grep -c 'execve(' p.txt)"
