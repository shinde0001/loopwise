set -x
for days in 12 31 5 9; do
  if [[ "$days" > 30 ]]; then
    echo "late: $days"
  fi
done
