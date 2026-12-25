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
mkdir -p machines/hill/logs
cp logs/door.log machines/hill/logs/

ssh hill 'grep -q FIRE logs/door.log'
echo "grep on Hill gave status $?"
ssh hill 'grep -c open logs/door.log'
echo "and now status $?"
ssh river 'grep -q FIRE logs/door.log'
echo "River gave status $?"
