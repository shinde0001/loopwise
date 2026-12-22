count=0
while IFS=';' read -r member _ _ days; do
  if [[ $member != member && $days -gt 30 ]]; then
    count=$(( count + 1 ))
  fi
done < loans.csv
echo "Loans over 30 days: $count"
