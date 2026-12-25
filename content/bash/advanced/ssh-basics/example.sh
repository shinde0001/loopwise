#!/bin/bash
# Ask the Hill branch how many loans it has, from the desk at Central.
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
mkdir -p machines/hill
head -n 6 loans.csv > machines/hill/loans.csv

if count=$(ssh hill 'tail -n +2 loans.csv | wc -l'); then
  echo "Hill has $count loans."
fi
ssh river 'wc -l < loans.csv' || echo "River: status $?"
