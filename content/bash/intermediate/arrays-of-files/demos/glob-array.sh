#!/bin/bash
files=(old/*)
echo "Files: ${#files[@]}"
printf '[%s]\n' "${files[@]}"
