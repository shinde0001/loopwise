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
printf '%s\n' "check the backup" "buy stamps" > machines/hill/notes.txt
printf '%s\n' "call the printer company" "order cards" > "machines/hill/my notes.txt"
printf '%s\n' "lock the side door" "turn off lights" > "machines/hill/it's late.txt"

# One file name arrives on standard input. It may hold spaces.
IFS= read -r name
printf -v safe '%q' "$name"
ssh hill "head -n 1 $safe"
