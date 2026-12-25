#!/bin/bash
# A settings file arrives on standard input.
declare -A conf
n=0
problems=0
while IFS='=' read -r key value; do
  n=$((n + 1))
  [[ -z $key || $key == '#'* ]] && continue
  case $key in
    keep_days)
      if [[ $value =~ ^[0-9]+$ ]]; then
        conf[$key]=$value
      else
        echo "line $n: keep_days must be a whole number"
        problems=$((problems + 1))
      fi
      ;;
    log_dir)
      conf[$key]=$value
      ;;
    *)
      echo "line $n: unknown setting $key"
      problems=$((problems + 1))
      ;;
  esac
done
if (( problems > 0 )); then
  echo "problems: $problems"
  exit 1
fi
echo "settings ok: keep ${conf[keep_days]:-7} days, logs in ${conf[log_dir]:-logs}"
