#!/bin/bash
# Loans arrive as name;title;kind;days, without a heading.
# Print the name and the title of each loan of more than 30 days.
awk -F ';' '{ print }'
