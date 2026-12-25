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
mkdir -p machines/harbour machines/hill machines/park
cp members.txt machines/harbour/
head -n 2 members.txt > machines/park/members.txt
printf '%s\n' harbour hill park > hosts.txt

while read -r host; do
  ssh "$host" 'wc -l < members.txt'
done < hosts.txt
