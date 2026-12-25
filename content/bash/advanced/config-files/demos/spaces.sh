#!/bin/bash
printf '%s\n' 'keep_days = 14' > hill.conf

while IFS='=' read -r key value; do
  echo "key [$key], value [$value]"
  case $key in
    keep_days) echo "known setting" ;;
    *) echo "unknown setting: $key" ;;
  esac
done < hill.conf
