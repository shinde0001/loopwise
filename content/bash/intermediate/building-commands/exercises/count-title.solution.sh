#!/bin/bash
# The first line of the input is a title. Count the loans of it.
IFS= read -r title
cmd=(grep -c -- ";$title;" loans.csv)
"${cmd[@]}"
