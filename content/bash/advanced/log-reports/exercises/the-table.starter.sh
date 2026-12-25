#!/bin/bash
# The input is the log of one day. The fields after the level may come in any order.
echo 'branch loans errors'
awk '{ print $3, $4 }'
