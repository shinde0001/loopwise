#!/bin/bash
echo 'text=$(cat welcome.txt)' > with-cat.sh
echo 'text=$(< welcome.txt)' > with-read.sh
for script in with-cat.sh with-read.sh; do
  strace -f -qq -e trace=execve -o p.txt bash "$script"
  echo "$script: $(grep -c 'execve(' p.txt) programs"
done
