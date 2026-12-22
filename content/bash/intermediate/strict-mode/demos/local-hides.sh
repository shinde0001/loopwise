#!/bin/bash
# warns
set -e

joined() {
  local rows=$(cat loan.csv)
  echo "local gave status $?"
}

separate() {
  local rows
  rows=$(cat loan.csv)
  echo "this line is never reached"
}

joined
separate
