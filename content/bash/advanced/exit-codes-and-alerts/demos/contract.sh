#!/bin/bash
# The backup promises: 0 done, 1 failed, 75 busy (try again later).
cat > backup.sh <<'END'
case $1 in
  good) exit 0 ;;
  busy) exit 75 ;;
  *) exit 1 ;;
esac
END
for night in good busy disk-full; do
  bash backup.sh "$night"
  status=$?
  case $status in
    0) echo "$night: done" ;;
    75) echo "$night: busy, no alert" ;;
    *) echo "$night: failed with $status, ALERT" ;;
  esac
done
