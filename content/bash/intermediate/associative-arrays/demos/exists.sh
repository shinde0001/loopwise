#!/bin/bash
declare -A phone=([Amara]=201 [Dana]='')
for who in Amara Dana Emil; do
    if [[ -z ${phone[$who]+set} ]]; then
        echo "$who: not in the list"
    elif [[ -z ${phone[$who]} ]]; then
        echo "$who: in the list, no number"
    else
        echo "$who: ${phone[$who]}"
    fi
done
