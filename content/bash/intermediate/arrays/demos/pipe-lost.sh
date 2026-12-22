#!/bin/bash
sort members.txt | mapfile -t lost
echo "After the pipe: ${#lost[@]}"
sort members.txt > sorted.txt
mapfile -t names < sorted.txt
echo "After the file: ${#names[@]}"
