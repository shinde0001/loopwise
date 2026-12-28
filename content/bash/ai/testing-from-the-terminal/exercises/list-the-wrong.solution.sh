#!/bin/bash
# Each input line is: title;right subject;the subject that the model said
# For every wrong answer print: TITLE: right R, the model said G
# At the end print: wrong: W of N
awk -F';' '$2 != $3 { w++; print $1 ": right " $2 ", the model said " $3 }
END { printf "wrong: %d of %d\n", w, NR }'
