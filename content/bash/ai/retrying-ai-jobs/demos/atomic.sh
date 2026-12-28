#!/bin/bash
# A job that fails after it has written part of its result.
job() { echo "title;subject"; echo "Ten Bridges;history"; return 1; }
echo "--- writing straight into results.csv"
job > results.csv
echo "job status: $?, results.csv has $(wc -l < results.csv) lines"
rm -f results.csv
echo "--- writing into a temporary file, and moving it only on success"
if job > results.tmp; then
  mv results.tmp results.csv
else
  rm -f results.tmp
  echo "job failed, no results.csv was written"
fi
[[ -e results.csv ]] || echo "results.csv does not exist"
