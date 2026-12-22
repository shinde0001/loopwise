#!/bin/bash
# Show the names in order and keep a copy in report.txt.
sort > report.txt
echo "saved: $(wc -l < report.txt)"
