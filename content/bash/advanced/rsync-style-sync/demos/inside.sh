#!/bin/bash
mkdir -p src dest
echo 'a' > src/one.txt
echo 'b' > src/two.txt
echo 'a' > dest/one.txt
new=0
changed=0
same=0
for file in src/*; do
  name=${file#src/}
  if [[ ! -e dest/$name ]]; then
    new=$((new + 1))
  elif cmp -s "$file" "dest/$name"; then
    same=$((same + 1))
  else
    changed=$((changed + 1))
  fi
done
echo "new=$new changed=$changed same=$same"
