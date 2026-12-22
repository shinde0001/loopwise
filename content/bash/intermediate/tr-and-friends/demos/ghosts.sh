#!/bin/bash
printf 'Nadia\r\nOwen\r\nLuis\r\nAmara\r\n' > harbour.txt
cat harbour.txt
echo "Lines that are exactly Amara:"
grep -c '^Amara$' harbour.txt
