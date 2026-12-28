#!/bin/bash
# Each input line holds two words: the right subject, and the subject that the model said.
# Print the accuracy as a whole number of percent, for example: accuracy: 75 percent
awk '$1 == $2 { r++ } END { printf "accuracy: %d percent\n", r / NR }'
