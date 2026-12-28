#!/bin/bash
# Which titles were borrowed most? Doubles must not count twice.
cat > loans-all.csv <<'DATA'
201;harbour;Water;science;12
202;harbour;Blue Hour;novel;31
203;hill;Water;science;9
204;hill;Ten Bridges;history;44
201;harbour;Water;science;12
205;park;The Night Sky;science;5
206;park;Water;science;28
207;oak;Blue Hour;novel;3
DATA
sort -u loans-all.csv | cut -d';' -f3 | sort | uniq -c | sort -k1,1nr -k2
