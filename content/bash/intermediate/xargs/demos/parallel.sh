#!/bin/bash
printf '%s\0' Main Harbour Hill |
  xargs -0 -n 1 -P 3 bash -c 'sleep 0.2; echo "$1 checked"' _ |
  sort
