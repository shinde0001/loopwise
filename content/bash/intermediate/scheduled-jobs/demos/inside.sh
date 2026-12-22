#!/bin/bash
line='30 2 * * 1-5 /home/student/jobs/backup.sh'
read -r minute hour day month weekday command <<< "$line"
echo "minute=$minute hour=$hour"
echo "day=$day month=$month weekday=$weekday"
echo "command=$command"
