#!/bin/bash
line='30 2 * * 1-5 /srv/jobs/report.sh --short'
read -r min hour day month weekday command <<< "$line"
echo "minute: $min"
echo "hour: $hour"
echo "days: $day $month $weekday"
echo "command: $command"
