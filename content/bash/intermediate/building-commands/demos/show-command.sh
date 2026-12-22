#!/bin/bash
cmd=(find books -name '*.txt' -newer 'my list')
printf '%q ' "${cmd[@]}"
echo
