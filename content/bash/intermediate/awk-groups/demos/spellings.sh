#!/bin/bash
printf 'Luis;3\nluis;4\nLuis ;5\n' | awk -F ';' '
  { t[$1] += $2 }
  END { for (k in t) print "[" k "] " t[k] }
' | sort
