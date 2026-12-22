#!/bin/bash
set -e
mkdir work
sort members.txt > work/sorted.txt
cp work/sorted.txt bakcup/members.txt
rm -rf work
