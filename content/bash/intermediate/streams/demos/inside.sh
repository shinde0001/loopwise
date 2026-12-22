#!/bin/bash
where=<(echo 'hello')
case $where in
  /dev/fd/*) echo 'it is a file name under /dev/fd' ;;
esac
cat <(echo 'and it can be read like a file')
