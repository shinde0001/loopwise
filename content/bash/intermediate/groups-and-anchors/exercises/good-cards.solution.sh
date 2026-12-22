#!/bin/bash
# Card numbers arrive on standard input, one on each line.
# Print only the good ones.

grep -E '^[CHL]-[0-9]{4}$'
