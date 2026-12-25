#!/bin/bash
mkdir -p out
files=(logs/access.log logs/backup.log logs/door.log members.txt)
for f in "${files[@]}"; do
  name=${f##*/}
  sort "$f" > "out/$name.sorted" &
done
wait
for f in "${files[@]}"; do
  name=${f##*/}
  echo "$name: $(head -n 1 "out/$name.sorted")"
done
