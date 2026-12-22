#!/bin/bash
read -r member
echo "Loans of $member:"
grep "$member;" loans.csv
