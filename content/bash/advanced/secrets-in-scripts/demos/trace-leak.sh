#!/bin/bash
echo 'Lib-2026-night' > db.pass
chmod 600 db.pass
connect() { [[ -n $1 ]]; }
set -x
IFS= read -r password < db.pass
echo "connecting with ${#password} characters of password"
connect "$password"
