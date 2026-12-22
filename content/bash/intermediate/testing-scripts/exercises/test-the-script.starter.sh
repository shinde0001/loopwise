#!/bin/bash
cat > count.sh <<'END'
if [[ ! -f $1 ]]; then
  echo "count.sh: no file $1" >&2
  exit 1
fi
grep -c . "$1"
END
# Each input line: a file name, then the exit status that count.sh should give.
