#!/bin/bash
mkdir -p backup
printf 'members.txt\nloans.csv\n' | xargs -I{} cp {} backup/{}.bak
ls backup
