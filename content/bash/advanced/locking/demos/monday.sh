#!/bin/bash
# The backup log of Monday morning, after the repairs.
cat > backup.log <<'END'
07:10 start (timer, catching up)
07:15 start (Tariq, by hand)
07:41 end
07:44 end
END
echo "starts: $(grep -c start backup.log)"
echo "ends: $(grep -c end backup.log)"
