#!/bin/bash
cat > day.log <<'END'
09:02 INFO  branch=hill event=loan
09:05 INFO  event=loan branch=river
09:07 ERROR branch=hill event=scan error=no-card
END
# val(KEY) gives the value of KEY=... in the current line, wherever it stands.
awk 'function val(k,   i) {
       for (i = 1; i <= NF; i++) if (index($i, k "=") == 1) return substr($i, length(k) + 2)
       return ""
     }
     { e = val("error"); if (e == "") e = "-"; print val("branch"), val("event"), e }' day.log
