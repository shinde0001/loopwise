#!/bin/bash
declare -A phone=([Luis]=305 [Amara]=201 [Chen]=417)
for who in "${!phone[@]}"; do
    echo "$who ${phone[$who]}"
done | sort
