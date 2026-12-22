#!/bin/bash
work() {
  while read -r name; do
    if [[ $name == bad* ]]; then echo "cannot copy $name" >&2; else echo "copied $name"; fi
  done
}

work > night.log
echo "lines in the log: $(wc -l < night.log)"
cat night.log
