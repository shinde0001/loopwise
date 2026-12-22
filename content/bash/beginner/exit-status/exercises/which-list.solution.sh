#!/bin/bash
read -r title
grep -q "$title" books/history.txt && { echo "history"; exit; }
grep -q "$title" books/novels.txt && { echo "novels"; exit; }
grep -q "$title" books/science.txt && { echo "science"; exit; }
echo "not in the library"
