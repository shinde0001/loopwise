#!/bin/bash
mkdir box
echo "keep me" > box/notice.txt
chmod 444 box/notice.txt
stat -c '%A %n' box box/notice.txt
rm -f box/notice.txt
echo "after rm: $(ls box | wc -l) files in box"
