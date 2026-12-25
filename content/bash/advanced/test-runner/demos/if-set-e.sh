#!/bin/bash
test_copy() {
  cp nothing.txt backup.txt
  echo "  ...and the test went on after cp failed"
}

if ( set -e; test_copy ); then
  echo "ok   test_copy, although cp failed"
fi
