#!/bin/bash
awk -F ';' 'NR > 1 { days += $4; print $4, "so far", days }' loans.csv | head -n 4
