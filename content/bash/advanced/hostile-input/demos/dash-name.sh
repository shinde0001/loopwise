#!/bin/bash
# Somebody left an empty file called -n in the folder.
mkdir -p returns && cd returns || exit 1
echo 'first' > a.txt
echo 'second' > b.txt
touch -- -n
echo "cat *"
cat *
echo "cat ./*"
cat ./*
