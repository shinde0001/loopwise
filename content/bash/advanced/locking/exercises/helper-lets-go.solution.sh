#!/bin/bash
run() {
  (
    flock -n 9 || { echo "run $1: busy"; exit 0; }
    # The helper sends the report. It may take a while.
    sleep 0.3 9>&- &
    echo "run $1: done"
  ) 9> job.lock
}
run 1
run 2
wait
