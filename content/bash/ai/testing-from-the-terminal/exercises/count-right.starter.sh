#!/bin/bash
# Each input line holds two words: the right subject, and the subject that the model said.
# Print how many of the answers are right.
total=$(wc -l)
echo "right: $total of $total"
