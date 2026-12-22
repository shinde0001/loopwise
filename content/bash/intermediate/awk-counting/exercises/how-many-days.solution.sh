#!/bin/bash
# Loans arrive as name;title;kind;days, without a heading.
awk -F ';' '{ days += $4 } END { print days + 0 }'
