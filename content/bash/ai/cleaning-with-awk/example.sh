#!/bin/bash
# Check every loan. Good ones go to clean.csv, bad ones go to rejects.csv with the reason.
cat > loans.csv <<'DATA'
id;branch;title;subject;days
211;harbour;Water;science;12
212;hill;Blue Hour;novel;31
213;park;Ten Bridges;;44
214;oak;The Night Sky;science;-3
215;river;Bread and Salt;history;abc
216;mill;Water;science;14
217;hill;Glass Harbour;novel;17;x
218;park;How Bees Think;science;900
219;hill;The Long River;novel;21
DATA
awk -F';' -v OFS=';' '
  BEGIN { n = split("harbour hill oak park river", names, " "); for (i = 1; i <= n; i++) known[names[i]] = 1 }
  NR == 1 { print > "clean.csv"; next }
  {
    why = ""
    if (NF != 5) why = "wrong number of fields"
    else if (!($2 in known)) why = "unknown branch"
    else if ($4 == "") why = "subject is empty"
    else if ($5 !~ /^-?[0-9]+$/) why = "days is not a number"
    else if ($5 < 1) why = "days is below 1"
    else if ($5 > 90) why = "days is above 90"
    if (why == "") print > "clean.csv"
    else { print $0, why > "rejects.csv"; bad++ }
  }
  END { printf "kept %d, rejected %d\n", NR - 1 - bad, bad }
' loans.csv
echo "--- clean.csv"
cat clean.csv
echo "--- rejects.csv"
cat rejects.csv
