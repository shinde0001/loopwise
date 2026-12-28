#!/bin/bash
# One line arrives: the last accepted accuracy and the new accuracy, both in percent.
# new at least old:             accept: better or equal
#                               new baseline: NEW
# new less than old, by at most 5: accept: slightly lower, baseline stays OLD
# new more than 5 below old:    reject: NEW is more than 5 below OLD
read -r old new
if (( new >= old )); then
  echo "accept: better or equal"
  echo "new baseline: $new"
elif (( new >= old - 5 )); then
  echo "accept: slightly lower, baseline stays $old"
else
  echo "reject: $new is more than 5 below $old"
fi
