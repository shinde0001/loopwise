#!/bin/bash
cp members.txt names.txt
sed 's/a/A/' names.txt > names.txt
wc -l names.txt
