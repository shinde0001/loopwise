#!/bin/bash
mkdir -p inbox
while read -r name; do touch "inbox/$name"; done

find inbox -name '*.tmp' -print0 | xargs -0 -r rm --
ls inbox
