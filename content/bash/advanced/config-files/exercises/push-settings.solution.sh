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
# The machines and their settings files. Leave these lines as they are.
mkdir -p machines/harbour machines/hill machines/park conf
printf '%s\n' 'keep_days=7' 'log_dir=logs' 'night_hour=2' > conf/defaults.conf
printf '%s\n' 'keep_days=14' 'log_dir=var/log' > conf/hill.conf
printf '%s\n' 'night_hour=3' > conf/park.conf

declare -A conf
load() {
  local key value
  while IFS='=' read -r key value; do
    [[ -z $key || $key == '#'* ]] && continue
    conf[$key]=$value
  done < "$1"
}

for host in harbour hill park; do
  conf=()
  load conf/defaults.conf
  [[ -f conf/$host.conf ]] && load "conf/$host.conf"
  for key in "${!conf[@]}"; do
    echo "$key=${conf[$key]}"
  done | sort > "conf/$host.final"
  ssh "$host" 'cat > night.conf' < "conf/$host.final"
done
for host in harbour hill park; do
  echo "== $host"
  ssh -n "$host" 'cat night.conf'
done
