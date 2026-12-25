#!/bin/bash
# Keep job.log and at most two older logs: job.log.1 (the newer) and job.log.2.
rotate() {
  : > job.log
}
# Each input line is either the word rotate or a line for the log. Leave the rest as it is.
while IFS= read -r line; do
  if [[ $line == rotate ]]; then
    rotate
  else
    echo "$line" >> job.log
  fi
done
for f in job.log job.log.1 job.log.2; do
  if [[ -f $f ]]; then
    echo "== $f"
    cat "$f"
  fi
done
