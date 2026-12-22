#!/bin/bash
cat > count.sh <<'END'
if [[ ! -f $1 ]]; then
  echo "count.sh: no file $1" >&2
  exit 1
fi
grep -c . "$1"
END
out=$(bash count.sh members.txt)
echo "good file: output=$out status=$?"
out=$(bash count.sh nothing.txt 2> errors.txt)
status=$?
echo "missing file: output=$out status=$status"
echo "on the error stream: $(cat errors.txt)"
