#!/bin/bash
{ sleep 0.2; echo 'job: report written' > report.txt; } &
echo 'script: reading now'
cat report.txt
wait
echo 'script: after wait'
cat report.txt
