#!/bin/bash
# The number of runs that exist already arrives on standard input.
read -r done_runs
mkdir -p ai-logs
for (( i = 1; i <= done_runs; i++ )); do
  touch "ai-logs/$(printf 'run-%02d' "$i").log"
done
# Print the name of the next log.
n=$(find ai-logs -name 'run-*.log' | wc -l)
printf 'run-%02d.log\n' $((n + 1))
