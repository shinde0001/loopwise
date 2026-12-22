#!/bin/bash
# Notes arrive on standard input.
# Print only the times, such as 17:30.

grep -oE '[0-9]+:[0-9]+'
