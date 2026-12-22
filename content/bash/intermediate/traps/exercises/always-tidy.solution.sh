#!/bin/bash
cat > job.sh <<'END'
set -e
trap 'rm -rf work' EXIT
mkdir work
sort "$1" > work/sorted.txt
head -n 1 work/sorted.txt
END

read -r file
if bash job.sh "$file" 2> /dev/null; then
  echo "job: ok"
else
  echo "job: failed"
fi
if [[ -d work ]]; then echo "work left behind"; fi
