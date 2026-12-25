#!/bin/bash
# Pretend ssh: each machine is a folder in machines/.
# Like the real ssh, it also reads what is left on standard input, unless -n is given.
ssh() {
  if [[ $1 == -n ]]; then
    shift
    ssh "$@" < /dev/null
    return
  fi
  local host=$1
  shift
  if [[ ! -d machines/$host ]]; then
    echo "ssh: Could not resolve hostname $host: Name or service not known" >&2
    return 255
  fi
  (cd "machines/$host" && BRANCH=$host bash -c "$*"; status=$?; cat > /dev/null; exit "$status")
}
# The branch computers. Leave these lines as they are.
mkdir -p machines/harbour machines/hill machines/park
head -n 4 members.txt > machines/harbour/members.txt
cp members.txt machines/hill/
head -n 2 members.txt > machines/park/members.txt

set -euo pipefail
hosts=(harbour hill river park)
for host in "${hosts[@]}"; do
  n=$(ssh -n "$host" 'wc -l < members.txt')
  echo "$host: $n members"
done
