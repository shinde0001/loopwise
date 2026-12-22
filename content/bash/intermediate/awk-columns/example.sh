#!/bin/bash
# Which loans need a reminder?
echo 'Out for more than 20 days:'
awk -F ';' '
  NR > 1 && $4 > 20 {
    print $1, $2, $4
  }
' loans.csv
echo 'End of the list.'
