#!/bin/bash
# Do the five fields fit their ranges? A line with a wrong number would never run, or would run at the wrong time.
validate() {
  echo "$1" | awk '{
    split("minute hour day-of-month month weekday", name, " ")
    split("0 0 1 1 0", lo, " "); split("59 23 31 12 7", hi, " ")
    if (NF < 6) { print "bad: no command"; exit }
    for (i = 1; i <= 5; i++) {
      if ($i == "*") continue
      if ($i !~ /^[0-9]+$/) { print "bad: " name[i] " " $i " is not a number"; exit }
      if ($i + 0 < lo[i] || $i + 0 > hi[i]) { print "bad: " name[i] " " $i " is out of range"; exit }
    }
    print "ok" }'
}
validate "0 2 * * * /home/ines/ai/nightly.sh"
validate "60 2 * * * /home/ines/ai/nightly.sh"
validate "0 25 * * * /home/ines/ai/nightly.sh"
validate "0 2 * * *"
validate "0 two * * * /home/ines/ai/nightly.sh"
