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
mkdir -p machines/hill conf
printf '%s\n' 'keep_days=14' 'log_dir=var/log' > conf/hill.conf

ssh hill 'cat > night.conf' < conf/hill.conf
echo "sent, status $?"
ssh -n hill 'grep keep_days night.conf'
