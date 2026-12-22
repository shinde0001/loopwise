count=0
while IFS=';' read -r _ _ _ days; do
  if [[ "$days" > 30 ]]; then
    count=$(( count + 1 ))
  fi
done < loans.csv
echo "Loans over 30 days: $count"
