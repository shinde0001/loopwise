#!/bin/bash
declare -A shelf=([science]='Room 2' [novel]='Room 1')
for kind in science novel history; do
    echo "$kind: ${shelf[$kind]:-not sorted yet}"
done
