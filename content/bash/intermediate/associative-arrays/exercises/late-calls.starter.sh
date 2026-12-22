#!/bin/bash
# Input: first lines "name;phone", then an empty line, then lines "name;title".
declare -A phone
while IFS=';' read -r who number; do
    phone[$who]=$number
done
