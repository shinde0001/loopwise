#!/bin/bash
re='^([0-9]{2}):([0-9]{2})$'
[[ '08:45' =~ $re ]]
hour="${BASH_REMATCH[1]}"
minute="${BASH_REMATCH[2]}"
echo "$(( 10#$hour * 60 + 10#$minute )) minutes after midnight"
