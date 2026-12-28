#!/bin/bash
# set -x prints every command with its words, and the key is one of them.
export LIBRARY_AI_KEY=demo-key-1234
send() { :; }
echo "--- with set -x around the call:"
( set -x; send "Authorization: Bearer $LIBRARY_AI_KEY" ) 2>&1
echo "--- without it:"
send "Authorization: Bearer $LIBRARY_AI_KEY" 2>&1
echo "(nothing is shown)"
