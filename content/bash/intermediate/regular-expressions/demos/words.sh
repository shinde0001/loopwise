#!/bin/bash
printf '%s\n' 'new card' 'three cards' 'discard this' 'card-reader' > words.txt
echo 'card:'
grep -c card words.txt
echo 'card as a word:'
grep -w card words.txt
