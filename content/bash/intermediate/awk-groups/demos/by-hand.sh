#!/bin/bash
awk -F ';' '
  $1 == "Amara" { amara++ }
  $1 == "Luis"  { luis++ }
  $1 == "Chen"  { chen++ }
  END { print "Amara", amara; print "Luis", luis; print "Chen", chen }
' loans.csv
