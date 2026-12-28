#!/bin/bash
# Each input line holds two words: the right subject, and the subject that the model said.
# Print how many of the answers are right.
awk '$1 == $2 { r++ } END { printf "right: %d of %d\n", r, NR }'
