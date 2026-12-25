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
mkdir -p machines/hill machines/harbour
cp members.txt machines/hill/
head -n 3 members.txt > machines/harbour/members.txt

ssh hill 'wc -l < members.txt'
ssh harbour 'sort members.txt | head -n 1'
echo "Here I am at $BRANCH."
