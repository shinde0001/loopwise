#!/bin/bash
line='Amara;Water;science;12'
IFS=';' read -r member title kind days <<< "$line"
echo "$member has $title for $days days"
tr 'a-z' 'A-Z' <<< "$kind"
