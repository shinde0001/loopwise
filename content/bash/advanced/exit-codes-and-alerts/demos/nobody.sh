#!/bin/bash
cat > job.sh <<'END'
echo 'ERROR event=copy error="disk full"'
exit 1
END
# cron starts the job. The output goes nowhere.
bash job.sh > /dev/null 2>&1
echo "the job ended with status $?, and nobody was told"
