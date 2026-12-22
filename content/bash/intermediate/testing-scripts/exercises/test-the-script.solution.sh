#!/bin/bash
cat > count.sh <<'END'
if [[ ! -f $1 ]]; then
  echo "count.sh: no file $1" >&2
  exit 1
fi
grep -c . "$1"
END
# Each input line: a file name, then the exit status that count.sh should give.
failed=0
while read -r file expected; do
  bash count.sh "$file" > /dev/null 2>&1
  actual=$?
  if [[ $actual == "$expected" ]]; then
    echo "ok $file"
  else
    echo "FAIL $file: expected status $expected, got $actual"
    failed=$((failed + 1))
  fi
done
(( failed == 0 )) && echo 'ready for the branches'
