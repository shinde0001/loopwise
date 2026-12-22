#!/bin/bash
# The job ends in the middle of writing.
cat > job.sh <<'END'
{
  echo "Amara"
  exit 1
  echo "Chen"
} > list.txt
END
bash job.sh
echo "list.txt holds $(wc -l < list.txt) of 2 lines"
