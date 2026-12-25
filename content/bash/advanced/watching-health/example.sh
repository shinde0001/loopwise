#!/bin/bash
# A copy of what df -P printed at Station this morning.
cat > df.txt <<'END'
Filesystem     1024-blocks      Used Available Capacity Mounted on
/dev/sda1         41152736  37243226   3909510      91% /
/dev/sdb1        976284628 488142314 488142314      50% /srv/backup
END
awk 'NR > 1 {
  use = $5; sub("%", "", use)
  state = (use >= 90 ? "CRITICAL" : use >= 80 ? "WARN" : "ok")
  print state, $6, use "%"
}' df.txt
