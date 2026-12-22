total=0
cat loans.csv | while IFS=';' read -r _ _ kind days; do
  if [[ $kind == novel ]]; then
    total=$days
  fi
done
echo "Days of all novels: $total"
