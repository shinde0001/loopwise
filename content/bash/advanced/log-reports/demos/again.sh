#!/bin/bash
# What Ines typed this morning, and yesterday, and the day before.
echo "lines: $(wc -l < logs/access.log)"
echo "errors: $(grep -c ' ERROR ' logs/access.log)"
grep ' ERROR ' logs/access.log | cut -d' ' -f3 | sort | uniq -c
