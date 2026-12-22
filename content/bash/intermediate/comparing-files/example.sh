#!/bin/bash
printf 'Amara\nChen\nDana\nEmil\nFarah\nNadia\n' > new.txt
sort members.txt > old.txt
diff -u --label old --label new old.txt new.txt > changes.txt
status=$?
case $status in
  0) echo "No change." ;;
  1) echo "The list has changed:"
     cat changes.txt ;;
  *) echo "The lists could not be compared." ;;
esac
