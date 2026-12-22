#!/bin/bash
# Copy the loan list and report honestly
mkdir -p backup
cp loans.csv backup/loans.csv && echo "Backup done"
cp fines.csv backup/fines.csv || echo "Backup of the fines FAILED"
echo "Last status: $?"
