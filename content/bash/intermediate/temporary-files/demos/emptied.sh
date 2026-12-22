#!/bin/bash
# warns
echo "before: $(wc -l < members.txt) lines"
sort members.txt > members.txt
echo "after: $(wc -l < members.txt) lines"
