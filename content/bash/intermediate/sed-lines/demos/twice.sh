#!/bin/bash
cp books/novels.txt list.txt
sed -i.bak '1d' list.txt
sed -i.bak '1d' list.txt
echo "The list:"
cat list.txt
echo "The backup:"
cat list.txt.bak
