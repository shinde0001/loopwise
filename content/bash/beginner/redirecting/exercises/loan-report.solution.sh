# Build report.txt:
# 1. the line: Loan report
echo "Loan report" > report.txt
# 2. the heading of loans.csv
head -n 1 loans.csv >> report.txt
# 3. the last two loans
tail -n 2 loans.csv >> report.txt
cat report.txt
