total=0
while IFS=';' read -r _ _ kind days; do
  if [[ $kind == novel ]]; then
    total=$(( total + days ))
  fi
done < loans.csv
echo "Days of all novels: $total"
