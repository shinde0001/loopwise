#!/bin/bash
# Show the night settings of each branch: the defaults first, then the branch's own file.
mkdir -p conf
printf '%s\n' '# For every branch' 'keep_days=7' 'log_dir=logs' > conf/defaults.conf
printf '%s\n' 'keep_days=14' 'log_dir=var/log' > conf/hill.conf
printf '%s\n' 'keep_day=30' > conf/park.conf

declare -A conf
load() {
  local key value
  while IFS='=' read -r key value; do
    [[ -z $key || $key == '#'* ]] && continue
    case $key in
      keep_days | log_dir) conf[$key]=$value ;;
      *) echo "$1: unknown setting $key" >&2 ;;
    esac
  done < "$1"
}

for host in harbour hill park; do
  conf=()
  load conf/defaults.conf
  if [[ -f conf/$host.conf ]]; then
    load "conf/$host.conf"
  fi
  echo "$host: keep ${conf[keep_days]} days, logs in ${conf[log_dir]}"
done
