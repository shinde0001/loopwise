#!/bin/bash
cat > good.sh <<'END'
echo 'archive made'
END
cat > bad.sh <<'END'
echo 'starting'
cat nothing.txt
END
run_job() {
  bash "$1"
}
# The input names one job on each line.
while read -r job; do
  run_job "$job"
done
echo '--- log ---'
cat jobs.log
