#!/bin/bash
read -r word
grep -q "$word" logs/access.log || { echo "Nothing found for $word"; exit 1; }
grep -c "$word" logs/access.log
