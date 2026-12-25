#!/bin/bash
# Pretend ssh: each machine is a folder in machines/.
ssh() {
  local host=$1
  shift
  if [[ ! -d machines/$host ]]; then
    echo "ssh: Could not resolve hostname $host: Name or service not known" >&2
    return 255
  fi
  (cd "machines/$host" && BRANCH=$host bash -c "$*")
}
# The branch computer. Leave these lines as they are.
mkdir -p machines/hill
head -n 6 loans.csv > machines/hill/loans.csv

# This counts the loans file here at Central, not the one at Hill.
count=$(tail -n +2 loans.csv | wc -l)
echo "Hill: $count loans"
