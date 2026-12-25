#!/bin/bash
# The admin put the password here once. Leave these lines as they are.
mkdir -p secret
echo 'Lib-2026-night' > secret/db.pass
chmod 600 secret/db.pass
login() { [[ $1 == Lib-2026-night ]] && echo "logged in"; }

# Tracing is on for the whole night job, to find a bug.
set -x
IFS= read -r password < secret/db.pass
{ set +x; } 2> /dev/null
login "$password"
set -x
echo "report sent"
