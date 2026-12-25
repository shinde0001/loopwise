#!/bin/bash
cat > df.txt <<'END'
Filesystem     1024-blocks      Used Available Capacity Mounted on
/dev/sda1         41152736  37243226   3909510      91% /
/dev/sdb1        976284628 488142314 488142314      50% /srv/backup
END
# Field 5 is the capacity, field 6 the place where the disk is mounted.
awk 'NR > 1 { print $6, $5 }' df.txt
