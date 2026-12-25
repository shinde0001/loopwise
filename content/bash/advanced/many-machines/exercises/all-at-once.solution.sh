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
mkdir -p machines/harbour machines/hill machines/park machines/central
echo 41 > machines/harbour/used.txt
echo 87 > machines/hill/used.txt
echo 12 > machines/park/used.txt
echo 55 > machines/central/used.txt

# One machine name on each line of standard input.
mkdir -p out
hosts=()
declare -A job
while read -r host; do
  hosts+=("$host")
  ssh -n "$host" 'cat used.txt' > "out/$host.txt" 2> /dev/null &
  job[$host]=$!
done
for host in "${hosts[@]}"; do
  if wait "${job[$host]}"; then
    echo "$host: $(cat "out/$host.txt")% used"
  else
    echo "$host: no answer"
  fi
done
