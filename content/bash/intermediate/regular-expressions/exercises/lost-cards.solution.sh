#!/bin/bash
# Messages arrive on standard input.
# Print every Harbour card number once, in order.

grep -oE 'H-[0-9]+' | sort -u
