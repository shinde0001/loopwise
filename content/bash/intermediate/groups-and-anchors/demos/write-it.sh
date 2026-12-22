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
grep -E '[CHL]-[0-9]+' cards.txt
