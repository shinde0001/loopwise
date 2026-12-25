#!/bin/bash
# Keep the log of tonight and two older ones.
rotate() {
  rm -f job.log.2
  if [[ -f job.log.1 ]]; then mv job.log.1 job.log.2; fi
  if [[ -f job.log ]]; then mv job.log job.log.1; fi
}
for night in 1 2 3 4; do
  rotate
  echo "night $night" > job.log
done
head job.log*
