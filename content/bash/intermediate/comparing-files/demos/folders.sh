#!/bin/bash
cp -r books backup
echo 'New Title' >> backup/science.txt
rm backup/novels.txt
diff -rq books backup
