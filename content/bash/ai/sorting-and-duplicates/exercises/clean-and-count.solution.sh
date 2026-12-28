#!/bin/bash
# Loan lines arrive on standard input. Some lines are in it twice.
# Print the lines in order, each only once, and then a last line: removed: N
# where N is the number of lines that were taken away.
cat > in.txt
sort -u in.txt > out.txt
cat out.txt
echo "removed: $(( $(wc -l < in.txt) - $(wc -l < out.txt) ))"
