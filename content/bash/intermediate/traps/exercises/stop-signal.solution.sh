#!/bin/bash
cat > job.sh <<'END'
trap 'echo "cleaned, status $?"' EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
echo "working"
kill "-$1" $$
echo "finished"
END

read -r signal
bash job.sh "$signal"
echo "caller sees $?"
