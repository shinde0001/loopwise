#!/bin/bash
# The folder shared stands for /tmp: everybody may write there.
mkdir -p shared
echo 'notes that took a week' > notes.txt

# Somebody else prepared the fixed name before the script ran:
ln -s ../notes.txt shared/report.txt

# The script writes its report to the fixed name.
echo 'hill: 2 loans' > shared/report.txt
echo "notes.txt now holds: $(< notes.txt)"
