#!/bin/bash
# seq writes a million numbers, about 7 MB.
/bin/true $(seq 1000000) 2>/dev/null
echo "as arguments: status $?"
seq 1000000 | xargs /bin/true
echo "through xargs: status $?"
