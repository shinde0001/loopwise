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
# The branch computers. Leave these lines as they are.
mkdir -p machines/hill machines/harbour machines/oak
head -n 6 loans.csv > machines/hill/loans.csv
head -n 3 loans.csv > machines/harbour/loans.csv

# One branch name arrives on standard input.
read -r branch
count=$(ssh "$branch" 'wc -l < loans.csv' 2> /dev/null)
status=$?
if (( status == 255 )); then
  echo "$branch: no answer"
elif (( status != 0 )); then
  echo "$branch: the loans file is missing"
else
  echo "$branch: $((count - 1)) loans"
fi
