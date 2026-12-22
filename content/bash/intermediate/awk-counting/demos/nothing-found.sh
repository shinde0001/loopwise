#!/bin/bash
echo 'Without + 0:'
awk -F ';' '$1 == "Zed" { n++ } END { print "[" n "]" }' loans.csv
echo 'With + 0:'
awk -F ';' '$1 == "Zed" { n++ } END { print "[" n + 0 "]" }' loans.csv
