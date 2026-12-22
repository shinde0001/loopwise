#!/bin/bash
echo 'grep -c . members.txt' > count.sh
echo 'From my home folder:'
bash count.sh
echo 'From another folder:'
cd logs || exit 1
bash ../count.sh
