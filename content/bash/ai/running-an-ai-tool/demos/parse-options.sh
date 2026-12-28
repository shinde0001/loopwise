#!/bin/bash
# How a tool reads its options: a loop that takes one word, or two, at a time.
set -- --input new.txt --model titles.model --scores
model=""
input="-"
scores=no
while [[ $# -gt 0 ]]; do
  case $1 in
    --model) model=$2; shift ;;
    --input) input=$2; shift ;;
    --scores) scores=yes ;;
    *) echo "unknown option '$1'" >&2; exit 2 ;;
  esac
  shift
done
echo "model=$model input=$input scores=$scores"
