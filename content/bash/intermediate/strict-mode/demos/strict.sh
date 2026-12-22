#!/bin/bash
set -e
mkdir backup
cp loan.csv backup/loans.csv
cp members.txt backup/members.txt
echo "Backup complete."
