#!/bin/bash
cat > members.txt <<'LIST'
Amara
Luis
Chen
LIST
# The loans (name;title) arrive on standard input.
awk -F ';' '{ print $1 }'
