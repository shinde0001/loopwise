#!/bin/bash
# sort compares text unless you say that the lines are numbers.
printf '9\n12\n5\n100\n' > days.txt
echo "as text:     $(sort days.txt | tr '\n' ' ')"
echo "as numbers:  $(sort -n days.txt | tr '\n' ' ')"
echo "biggest first: $(sort -rn days.txt | tr '\n' ' ')"
printf 'water\nBlue Hour\nTen Bridges\nbread\n' > titles.txt
echo "capitals first: $(sort titles.txt | tr '\n' '|')"
echo "ignore case:    $(sort -f titles.txt | tr '\n' '|')"
