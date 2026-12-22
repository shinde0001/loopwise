#!/bin/bash
printf 'tea\nmilk\ntea\ntea\n' | awk '
  { count[$1]++ }
  END { for (word in count) print count[word], word }
' | sort -n -r
