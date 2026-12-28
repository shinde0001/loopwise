#!/bin/bash
# A number arrives on standard input: how many loans there are.
# Print three lines: train: A, validation: B, test: C.
# A is 60 percent and B is 20 percent of the number, each rounded down.
# C is what is left, so that A + B + C is the number.
read -r total
train=$((total * 60 / 100))
validation=$((total * 20 / 100))
echo "train: $train"
echo "validation: $validation"
echo "test: $((total - train - validation))"
