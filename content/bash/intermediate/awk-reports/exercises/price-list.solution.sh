#!/bin/bash
# Each line of input: name;days
awk -F ';' '{ printf "%-10s%4d\n", $1, $2 }'
