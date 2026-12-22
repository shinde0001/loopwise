#!/bin/bash
read -r action
read -r list
file="books/$list.txt"
if [[ ! -f $file ]]; then
  echo "No list $list"
  exit 1
fi
case "$action" in
  show) cat "$file" ;;
  count) wc -l < "$file" ;;
  *) echo "Unknown action: $action" ;;
esac
