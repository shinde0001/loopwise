#!/bin/bash
# The admin made the key file with the mode from the input. Leave these lines as they are.
read -r wanted
mkdir -p secret
echo 'Lib-2026-night' > secret/db.pass
chmod "$wanted" secret/db.pass

IFS= read -r password < secret/db.pass
echo "key accepted (${#password} characters)"
