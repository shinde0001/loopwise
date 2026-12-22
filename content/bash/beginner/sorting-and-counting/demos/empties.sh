#!/bin/bash
sort members.txt > members.txt
echo "Lines left:"
wc -l < members.txt
