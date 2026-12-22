#!/bin/bash
cat > good.sh <<'END'
echo 'archive made'
END
cat > bad.sh <<'END'
echo 'starting'
cat nothing.txt
END
run_job() {
  if bash "$1" >> jobs.log 2>&1; then
    echo "$1: ok"
  else
    echo "$1: FAILED"
  fi
}
# The input names one job on each line.
while read -r job; do
  run_job "$job"
done
echo '--- log ---'
cat jobs.log
