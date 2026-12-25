#!/bin/bash
# The backup last ran on 6 June.
echo '2026-06-06' > last-run
catch_up() {
  local today=$1
  if [[ $(cat last-run) < $today ]]; then
    echo "$today: running the backup"
    echo "$today" > last-run
  else
    echo "$today: already done today"
  fi
}
# The computer starts on 8 June, and once more the same day.
catch_up 2026-06-08
catch_up 2026-06-08
