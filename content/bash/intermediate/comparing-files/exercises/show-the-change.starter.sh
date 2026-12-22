#!/bin/bash
printf 'open=09:00\ncolour=blue\nname=Hill\n' > before.txt
printf 'open=10:00\ncolour=blue\nname=Hill\n' > after.txt
# Compare before.txt with after.txt in the form with - and +.
# The two names in the head are: before and after.

diff before.txt after.txt
