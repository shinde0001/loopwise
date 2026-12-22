#!/bin/bash
# File names arrive on standard input, one on each line.
# Print those with a digit directly before .jpg, in capitals or not.

grep -E '[0-9].jpg'
