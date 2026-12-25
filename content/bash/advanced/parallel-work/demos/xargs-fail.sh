#!/bin/bash
printf '%s\n' members.txt nothing.txt todo.txt |
  xargs -P 2 -I{} wc -l {} > /dev/null 2>&1
echo "xargs ended with status $?"
