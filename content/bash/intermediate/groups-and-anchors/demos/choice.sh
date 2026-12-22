#!/bin/bash
cat > cards.txt <<'END'
C-1042
H-2210
H-10427
XH-2210
L-77
L-3318 lost
L-4006
END
grep -E '^(C|H|L)-[0-9]{4}$' cards.txt
