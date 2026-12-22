#!/bin/bash
cat > setup.sh <<'END'
set -e
mkdir -p "$1"
cp members.txt "$1/members.txt"
ln -sfn "$1" latest
echo "ready: $1"
END

while read -r folder; do
  bash setup.sh "$folder" 2> /dev/null || echo "failed: $folder"
done
readlink latest
