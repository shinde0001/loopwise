#!/bin/bash
# The originals and last night's copy. Leave these lines as they are.
mkdir -p src dest
printf '%s\n' Amara Luis > src/members.txt
printf '%s\n' Water Bees > src/titles.txt
printf '%s\n' 'room 1' > src/rooms.txt
cp src/members.txt src/titles.txt dest/
echo 'an old plan' > dest/old.txt
# Each input line names a file that changed today at the source.
while read -r name; do
  echo 'changed today' >> "src/$name"
done
# Your sync comes here.
for file in src/*; do
  name=${file#src/}
  if [[ ! -e dest/$name ]]; then
    echo "new: $name"
  elif cmp -s "$file" "dest/$name"; then
    echo "same: $name"
    continue
  else
    echo "changed: $name"
  fi
  cp "$file" "dest/$name"
done
# Leave this line as it is: it shows what still differs.
diff -rq src dest
