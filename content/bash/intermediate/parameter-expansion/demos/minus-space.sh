#!/bin/bash
card="H-1042"
echo "With a space: ${card: -4}"
echo "Without: ${card:-4}"
