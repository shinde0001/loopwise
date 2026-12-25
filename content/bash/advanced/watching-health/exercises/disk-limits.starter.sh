#!/bin/bash
# The input is what df -P printed: a header line, then one line for each disk.
awk '{ print $6, $5 }'
