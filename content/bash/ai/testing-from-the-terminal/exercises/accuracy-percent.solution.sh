#!/bin/bash
# Each input line holds two words: the right subject, and the subject that the model said.
# Print the accuracy as a whole number of percent, for example: accuracy: 75 percent
awk '$1 == $2 { r++ } END { if (NR == 0) print "no answers to count"; else printf "accuracy: %.0f percent\n", 100 * r / NR }'
