#!/bin/bash
# Loans arrive as name;title;kind;days, without a heading.
awk -F ';' '{ print $3 }'
