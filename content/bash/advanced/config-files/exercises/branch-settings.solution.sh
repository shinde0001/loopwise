#!/bin/bash
# The settings files. Leave these lines as they are.
mkdir -p conf
printf '%s\n' 'keep_days=7' 'log_dir=logs' 'night_hour=2' > conf/defaults.conf
printf '%s\n' '# Hill is bigger' 'keep_days=14' 'log_dir=var/log' > conf/hill.conf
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
  if [[ -f conf/$host.conf ]]; then
    load "conf/$host.conf"
  fi
  echo "$host: keep ${conf[keep_days]} days, logs in ${conf[log_dir]}, starts at ${conf[night_hour]}"
done
