# Keep a record of the drafts before they go
echo "Removed drafts" > record.txt
ls old/*.tmp >> record.txt
printf '%s\n' "Checked by Ines" "Done by Bo" >> record.txt
rm old/*.tmp
cat missing.txt 2> problems.txt
cat record.txt
wc -l < problems.txt
