#!/bin/bash
close_day() {
  set -euo pipefail
  work=$(mktemp -d)
  trap 'rm -rf -- "$work"; echo "cleaned up"' EXIT
  echo "working"
  false
  echo "never reached"
}
( close_day )
echo "the job ended with status $?"
