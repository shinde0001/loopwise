#!/bin/bash
awk 'BEGIN {
  printf "[%s]\n", "Luis"
  printf "[%8s]\n", "Luis"
  printf "[%-8s]\n", "Luis"
  printf "[%5d]\n", 42
  printf "[%.1f]\n", 21.6667
  printf "[%7.2f]\n", 21.6667
  printf "[%d%%]\n", 85
}'
