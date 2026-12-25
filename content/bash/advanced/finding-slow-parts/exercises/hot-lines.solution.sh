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
PS4='+ line ${LINENO}: ' bash -x check.sh 2> trace.txt > /dev/null
grep -o '^+* line [0-9]*' trace.txt | sed 's/^+* //' | sort | uniq -c |
  sort -k3,3n | awk '{ print "line " $3 ": " $1 " steps" }'
