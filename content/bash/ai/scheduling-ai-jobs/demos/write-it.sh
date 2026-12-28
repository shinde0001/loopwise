#!/bin/bash
# A cron line is five fields and a command. Try other lines.
line="30 2 * * * /home/ines/ai/nightly.sh"
echo "$line" | awk '{ printf "runs at %02d:%02d\n", $2, $1 }'
