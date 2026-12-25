#!/bin/bash
# Ask every branch how full its disk is, and name the ones that did not answer.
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
# Each machine keeps its disk use in used.txt. A real script would ask df.
mkdir -p machines/harbour machines/hill machines/park machines/central
echo 41 > machines/harbour/used.txt
echo 87 > machines/hill/used.txt
echo 12 > machines/park/used.txt
echo 55 > machines/central/used.txt

hosts=(central harbour hill river park)
failed=()
for host in "${hosts[@]}"; do
  if used=$(ssh -n "$host" 'cat used.txt' 2> /dev/null); then
    echo "$host: $used% used"
  else
    failed+=("$host")
  fi
done
if (( ${#failed[@]} > 0 )); then
  echo "No answer from: ${failed[*]}"
  exit 1
fi
