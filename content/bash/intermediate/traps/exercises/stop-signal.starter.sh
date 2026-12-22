#!/bin/bash
cat > job.sh <<'END'
trap 'echo "cleaned, status $?"' EXIT
echo "working"
kill "-$1" $$
echo "finished"
END

read -r signal
bash job.sh "$signal"
echo "caller sees $?"
