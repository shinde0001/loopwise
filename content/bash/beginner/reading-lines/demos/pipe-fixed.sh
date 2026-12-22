count=0
tail -n +2 loans.csv > rows.txt
while read -r _; do
    count=$((count + 1))
done < rows.txt
echo "Loans: $count"
