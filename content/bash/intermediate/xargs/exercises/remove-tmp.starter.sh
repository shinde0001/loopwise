#!/bin/bash
mkdir -p inbox
while read -r name; do touch "inbox/$name"; done

find inbox -name '*.tmp' | xargs rm
ls inbox
