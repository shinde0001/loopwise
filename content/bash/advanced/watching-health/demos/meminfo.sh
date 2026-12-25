#!/bin/bash
# The first lines of /proc/meminfo at Station, copied this morning.
cat > meminfo.txt <<'END'
MemTotal:        8000000 kB
MemFree:          240000 kB
MemAvailable:    4160000 kB
END
awk '$1 == "MemTotal:" { t = $2 } $1 == "MemFree:" { f = $2 } $1 == "MemAvailable:" { a = $2 }
  END { printf "free: %d%%  available: %d%%\n", f * 100 / t, a * 100 / t }' meminfo.txt
