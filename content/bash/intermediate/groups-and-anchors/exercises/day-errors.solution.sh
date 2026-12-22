#!/bin/bash
# Log lines arrive on standard input, such as: 10:12 ERROR printer offline
# Print the errors of the printer and the disk from 10:00 to 15:59.

grep -E '^1[0-5]:[0-9]{2} ERROR (printer|disk) '
