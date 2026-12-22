#!/bin/bash
printf 'open=09:00\ncolour=blue\nname=Hill\n' > before.txt
printf 'open=10:00\ncolour=blue\nname=Hill\n' > after.txt
diff -u --label before --label after before.txt after.txt
