#!/bin/bash
printf 'Amara\nLuis\n' > one.txt
printf 'Amara\nLuis \n' > two.txt
diff one.txt two.txt
diff one.txt two.txt | cat -A
diff -Z one.txt two.txt
echo "With -Z: status $?"
