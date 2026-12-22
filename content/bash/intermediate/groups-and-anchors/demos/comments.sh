#!/bin/bash
cat > settings.txt <<'END'
# opening hours
open=09:00

# colours
colour=blue
END
grep -vE '^(#|$)' settings.txt
