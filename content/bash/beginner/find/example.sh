#!/bin/bash
# Where are the old reports and the logs?
find . -name 'report-*.txt' | sort
echo '---'
find . -type f -name '*.log' | sort
echo '---'
find . -type d | sort
