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
asked=0
silent=0
while read -r host; do
  [[ -z $host ]] && continue
  asked=$((asked + 1))
  if used=$(ssh -n "$host" 'cat used.txt' 2> /dev/null); then
    echo "$host: $used% used"
  else
    echo "$host: no answer"
    silent=$((silent + 1))
  fi
done
echo "asked $asked, no answer $silent"
