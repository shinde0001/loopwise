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
mkdir -p machines/harbour machines/hill machines/park out
echo 41 > machines/harbour/used.txt
echo 12 > machines/park/used.txt

hosts=(harbour hill park)
declare -A job
for host in "${hosts[@]}"; do
  ssh -n "$host" 'cat used.txt' > "out/$host.txt" 2>&1 &
  job[$host]=$!
done
for host in "${hosts[@]}"; do
  if wait "${job[$host]}"; then
    echo "$host: $(cat "out/$host.txt")% used"
  else
    echo "$host: failed"
  fi
done
