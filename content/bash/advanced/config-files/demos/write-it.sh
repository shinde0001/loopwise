#!/bin/bash
mkdir -p conf
printf '%s\n' 'keep_days=7' 'log_dir=logs' > conf/defaults.conf
printf '%s\n' 'keep_days=14' > conf/hill.conf

declare -A conf
load() {
  local key value
  while IFS='=' read -r key value; do
    [[ -z $key || $key == '#'* ]] && continue
    conf[$key]=$value
  done < "$1"
}

load conf/defaults.conf
load conf/hill.conf
echo "keep ${conf[keep_days]} days, logs in ${conf[log_dir]}"
