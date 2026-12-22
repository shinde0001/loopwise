#!/bin/bash
cat > job.sh <<'END'
trap 'echo "EXIT trap, status $?"' EXIT
if [[ $1 == fixed ]]; then
  trap 'exit 143' TERM
fi
kill -TERM $$
echo "not reached"
END

bash job.sh plain
echo "caller sees $?"
echo "---"
bash job.sh fixed
echo "caller sees $?"
