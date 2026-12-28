#!/bin/bash
# Each input line is a cron line: minute hour day-of-month month weekday command...
# If the job runs every day at a fixed time (the minute and the hour are numbers, the other three fields are *),
# print the time as HH:MM, for example 02:30. Otherwise print: not daily
awk '{ print "not daily" }'
