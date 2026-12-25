#!/bin/bash
echo 'sleep 0.3' > worker.sh
bash worker.sh --password=Lib-2026-night &
sleep 0.1
line=$(tr '\0' ' ' < "/proc/$!/cmdline")
echo "What any user can read in /proc/PID/cmdline:"
echo "${line% }"
wait
