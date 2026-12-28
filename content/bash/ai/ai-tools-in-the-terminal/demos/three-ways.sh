#!/bin/bash
# A tool speaks in three ways: standard output, the error channel, and a status.
cat > titles.txt <<'DATA'
Water
Blue Hour
DATA
echo "--- a file that exists"
grep -c "Water" titles.txt
echo "status: $?"
echo "--- a file that does not exist"
grep -c "Water" missing.txt
echo "status: $?"
echo "--- the same, with the error message sent to a file"
grep -c "Water" missing.txt 2> errors.txt
echo "status: $?"
echo "errors.txt holds: $(cat errors.txt)"
