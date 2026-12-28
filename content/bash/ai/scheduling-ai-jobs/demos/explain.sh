#!/bin/bash
# Five fields, then the command. This function says what each field means.
explain() {
  echo "$1" | awk '{
    split("minute hour day-of-month month weekday", name, " ")
    out = ""
    for (i = 1; i <= 5; i++) {
      v = $i
      if (v == "*") w = "every"
      else if (v ~ /^\*\/[0-9]+$/) w = "every " substr(v, 3)
      else w = "at " v
      out = out name[i] ": " w (i < 5 ? ", " : "")
    }
    print out }'
}
explain "30 2 * * * /home/ines/ai/nightly.sh"
explain "0 6 * * 1-5 /home/ines/ai/report.sh"
explain "*/15 * * * * /home/ines/ai/check.sh"
explain "0 3 * * 0 /home/ines/ai/weekly.sh"
