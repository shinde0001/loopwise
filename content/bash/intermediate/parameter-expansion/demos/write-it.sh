#!/bin/bash
for path in books/*.txt; do
  name="${path##*/}"
  echo "$name"
done
