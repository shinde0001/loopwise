#!/bin/bash
printf 'members.txt\nnothing.txt\n' | xargs -n 1 grep -c . 2>/dev/null
echo "status: $?"
