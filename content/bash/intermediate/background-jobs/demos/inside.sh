#!/bin/bash
count=0
{ count=10; echo "in the job: $count"; } &
wait
echo "in the script: $count"
