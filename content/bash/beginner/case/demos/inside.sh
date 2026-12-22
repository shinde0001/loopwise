#!/bin/bash
code="B7"
case "$code" in
  A*) floor="ground floor" ;;
  [BC]*) floor="first floor" ;;
  *) floor="not known" ;;
esac
echo "$code: $floor"
