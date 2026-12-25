#!/bin/bash
# The log of the backup job for last week, copied from the server.
cat > backup.log <<'END'
Mon 02:30 backup done
Tue 02:30 backup done
Wed 02:30 backup done
Thu 02:30 backup done
Fri 02:30 backup done
Sat 02:30 backup done
END
echo "nights in the log: $(wc -l < backup.log)"
tail -n 1 backup.log
