#!/bin/bash
ssh() { (cd "machines/$1" && BRANCH=$1 bash -c "${*:2}"); }
mkdir -p machines/hill
echo "call the printer company" > "machines/hill/my notes.txt"

echo "--- one pair of quotes"
ssh hill cat "my notes.txt"
echo "--- quotes inside quotes"
ssh hill 'cat "my notes.txt"'
