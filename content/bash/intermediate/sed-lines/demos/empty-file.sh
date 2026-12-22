#!/bin/bash
cp members.txt names.txt
sed -n -i 's/Luis/Louis/' names.txt
wc -l names.txt
