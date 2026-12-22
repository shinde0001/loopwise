#!/bin/bash
mkdir -p inbox
touch 'inbox/scan 1.tmp' 'inbox/scan 2.tmp' inbox/list.txt
find inbox -name '*.tmp' -print0 | xargs -0 -r rm
ls inbox
