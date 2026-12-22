#!/bin/bash
for path in photos/room-*.jpg; do
  echo "${path%.jpg}-old.jpg"
done
