#!/bin/bash
printf 'cp ghost.txt copy.txt || { echo "stopping"; exit 1; }\necho "carry on"\n' > job.sh
bash job.sh
echo "job.sh ended with status $?"
