#!/bin/bash
shopt -s nullglob
files=(books/*.txt)
for f in "${files[@]}"; do
    echo "${f##*/}"
done
