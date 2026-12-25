#!/bin/bash
# Check each line of a crontab before it goes live.
cat > night.cron <<'END'
30 2 * * * /srv/jobs/backup.sh
* 3 * * * /srv/jobs/report.sh
END
while read -r min hour _ _ _ command; do
  if [[ $min == '*' && $hour != '*' ]]; then
    echo "warning: $command starts 60 times in hour $hour"
  else
    echo "ok: $command at $hour:$min"
  fi
done < night.cron
