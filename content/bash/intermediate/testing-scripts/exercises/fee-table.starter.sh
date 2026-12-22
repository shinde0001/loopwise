#!/bin/bash
late_fee() { if (( $1 > 14 )); then echo $(( ($1 - 14) * 5 )); else echo 0; fi; }
# Each input line: days, then the fee that Ines expects.
# Print a FAIL line for each wrong one, then the two numbers.
