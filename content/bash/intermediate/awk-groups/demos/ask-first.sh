#!/bin/bash
awk -F ';' '
  NR > 1 { n[$1]++ }
  END {
    if ("Zed" in n) print "Zed has loans"; else print "no loans for Zed"
    for (name in n) people++
    print "Names:", people
    x = n["Zed"]
    people = 0
    for (name in n) people++
    print "Names after reading n[\"Zed\"]:", people
  }
' loans.csv
