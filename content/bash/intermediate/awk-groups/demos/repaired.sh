#!/bin/bash
printf 'Luis;3\nluis;4\nLuis ;5\n' | awk -F ';' '
  {
    name = tolower($1)
    gsub(/ /, "", name)
    t[name] += $2
  }
  END { for (k in t) print "[" k "] " t[k] }
'
