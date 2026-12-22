set -x
late=0
for days in 12 31 40; do
  if [[ $days -gt 30 ]]; then
    late=$(( late + 1 ))
  fi
done
echo "$late"
