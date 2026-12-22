count=0
tail -n +2 loans.csv | while read -r _; do
    count=$((count + 1))
done
echo "Loans: $count"
