#!/bin/bash
# Run one step of the night work, but never longer than a moment.
{ timeout 0.2 sleep 5; status=$?; } 2>/dev/null
echo "status: $status"
if (( status == 124 )); then
  echo "the step was too slow and was stopped"
fi
