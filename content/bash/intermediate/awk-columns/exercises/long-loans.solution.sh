#!/bin/bash
# Loans arrive as name;title;kind;days, without a heading.
awk -F ';' '$4 > 30 { print $1, $2 }'
