#!/bin/bash
# First line of input: the limit. Then: name;days
read -r limit
echo "Limit: $limit"
awk -F ';' '$2 > limit { print $1 }'
