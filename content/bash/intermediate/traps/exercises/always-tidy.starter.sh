#!/bin/bash
cat > job.sh <<'END'
set -e
mkdir work
sort "$1" > work/sorted.txt
head -n 1 work/sorted.txt
rm -r work
END

read -r file
if bash job.sh "$file" 2> /dev/null; then
  echo "job: ok"
else
  echo "job: failed"
fi
if [[ -d work ]]; then echo "work left behind"; fi
