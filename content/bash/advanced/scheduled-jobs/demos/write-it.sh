#!/bin/bash
cat > branches.cron <<'END'
0 2 * * * /srv/jobs/backup.sh centre
0 2 * * * /srv/jobs/backup.sh harbour
* 3 * * * /srv/jobs/report.sh
END
while read -r min hour _ _ _ command; do
  echo "$hour:$min $command"
done < branches.cron
