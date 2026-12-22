#!/bin/bash
steps=()
cleanup() {
  local i
  for (( i = ${#steps[@]} - 1; i >= 0; i-- )); do
    echo "undo: ${steps[i]}"
  done
}
trap cleanup EXIT

steps+=("lock")
steps+=("work folder")
echo "end of the script"
