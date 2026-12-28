#!/bin/bash
# Each input line is a cron line: minute hour day-of-month month weekday command...
# If the job runs every day at a fixed time (the minute and the hour are numbers, the other three fields are *),
# print the time as HH:MM, for example 02:30. Otherwise print: not daily
awk '$1 ~ /^[0-9]+$/ && $2 ~ /^[0-9]+$/ && $3 == "*" && $4 == "*" && $5 == "*" { printf "%02d:%02d\n", $2, $1; next }
{ print "not daily" }'
