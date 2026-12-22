#!/bin/bash
names=(Amara Luis Chen)
phones=(201 305 417)
for i in "${!names[@]}"; do
    if [[ ${names[$i]} == Chen ]]; then
        echo "Chen: ${phones[$i]}"
    fi
done
