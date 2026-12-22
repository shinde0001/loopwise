#!/bin/bash
cat > job.sh <<'END'
set -e
report() {
  local status=$?
  if (( status == 0 )); then
    echo "job ok"
  else
    echo "job FAILED with $status"
  fi
}
trap report EXIT
echo "start"
cp "$1" copy.txt
echo "copied"
END

read -r file
bash job.sh "$file" 2> /dev/null || true
