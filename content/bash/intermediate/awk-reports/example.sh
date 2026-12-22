#!/bin/bash
# Members with several loans, and how long they keep a book on average.
min=2
printf '%-8s %5s %7s\n' Member Loans Average
awk -F ';' -v min="$min" '
  NR > 1 { n[$1]++; days[$1] += $4 }
  END {
    for (name in n)
      if (n[name] >= min)
        printf "%-8s %5d %7.1f\n", name, n[name], days[name] / n[name]
  }
' loans.csv | sort
