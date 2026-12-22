#!/bin/bash
echo 'shelf 12' > place.txt
grep -oE '[:digit:]' place.txt
echo '---'
grep -oE '[[:digit:]]+' place.txt
