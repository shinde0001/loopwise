#!/bin/bash
set -- "Amara" "history"
member="$1"
shelf="$2"
read -r days
echo "$member, $shelf, $days days, $# arguments"
