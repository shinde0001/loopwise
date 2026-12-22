#!/bin/bash
tr 'a-z' 'A-Z' < members.txt | head -n 2
echo '2021/03/14' | tr '/' '-'
echo 'red green blue' | tr ' ' '\n'
