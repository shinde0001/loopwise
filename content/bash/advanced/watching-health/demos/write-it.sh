#!/bin/bash
cat > df.txt <<'END'
Filesystem     1024-blocks      Used Available Capacity Mounted on
/dev/sda1         41152736  37243226   3909510      91% /
/dev/sdb1        976284628 488142314 488142314      50% /srv/backup
/dev/sdc1          1048576   1038090     10486      99% /var/log
END
awk 'NR > 1 { print $5, $6 }' df.txt
