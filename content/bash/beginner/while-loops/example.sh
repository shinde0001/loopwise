# Find the first free number for a copy of the loan list
mkdir backup
touch backup/loans-1.csv backup/loans-2.csv
n=1
while [[ -e backup/loans-$n.csv ]]; do
    n=$((n + 1))
done
cp loans.csv "backup/loans-$n.csv"
echo "Saved as loans-$n.csv"
ls backup
