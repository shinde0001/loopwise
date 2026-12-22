#!/bin/bash
desk=(Amara Luis Chen)
desk+=(Dana)
desk[1]=Lena
unset 'desk[0]'
echo "How many: ${#desk[@]}"
for i in "${!desk[@]}"; do
    echo "position $i: ${desk[$i]}"
done
