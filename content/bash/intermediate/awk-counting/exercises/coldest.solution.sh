#!/bin/bash
# Each line: room temperature
awk 'NR == 1 || $2 < min { min = $2; room = $1 } END { if (NR > 0) print room, min }'
