#!/bin/bash
# Show the loans of one kind: report.sh [-k kind] [-c] file
set -- -c -k science loans.csv
kind=novel
count=no
while getopts ':k:c' opt; do
  case $opt in
    k) kind=$OPTARG ;;
    c) count=yes ;;
    *) echo "problem with -$OPTARG" >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))
if [[ $count == yes ]]; then
  grep -c ";$kind;" "$1"
else
  grep ";$kind;" "$1"
fi
