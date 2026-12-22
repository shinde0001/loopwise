#!/bin/bash
printf 'Luis\nAmara\nDana\n' > old.txt
printf 'Dana\nEmil\nAmara\n' > new.txt

diff <(sort old.txt) <(sort new.txt)
echo "status: $?"
