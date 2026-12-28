#!/bin/bash
# Each input line is a cron line. Each of the five time fields is * or a whole number.
# Print ok for a good line. Otherwise print one of these:
#   bad: no command                       (fewer than 6 words)
#   bad: minute 60 is out of range        (the field name, the value; the ranges are minute 0-59, hour 0-23)
# Only the minute and the hour are checked here; the other three fields may be anything.
awk '{
  if (NF < 6) { print "bad: no command"; next }
  if ($1 != "*" && $1 + 0 > 59) { print "bad: minute " $1 " is out of range"; next }
  if ($2 != "*" && $2 + 0 > 23) { print "bad: hour " $2 " is out of range"; next }
  print "ok" }'
