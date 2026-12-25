#!/bin/bash
# How full the disk at Station was, at 07:00 each morning last week.
cat > disk-week.txt <<'END'
Mon 84%
Tue 85%
Wed 87%
Thu 88%
Fri 90%
Sat 92%
Sun 95%
END
cat disk-week.txt
echo 'errors in the morning report on each of these days: 0'
