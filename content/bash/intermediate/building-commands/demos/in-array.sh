#!/bin/bash
cmd=(grep -n 'Blue Hour' loans.csv)
printf '[%s]\n' "${cmd[@]}"
echo '---'
"${cmd[@]}"
