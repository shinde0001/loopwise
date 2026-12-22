#!/bin/bash
cat > job.sh <<'END'
echo 'start'
cat nothing.txt
echo 'end'
END
bash job.sh >> job.log 2>&1
echo 'Nothing appeared. In job.log:'
cat job.log
