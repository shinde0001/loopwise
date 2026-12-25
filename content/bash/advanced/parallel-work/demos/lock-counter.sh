#!/bin/bash
echo 0 > count.txt
add_one() {
  {
    flock 9
    n=$(< count.txt)
    echo $((n + 1)) > count.txt
  } 9> count.lock
}

for i in $(seq 10); do
  add_one "$i" &
done
wait
echo "count: $(< count.txt)"
