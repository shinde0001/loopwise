printf '%s\n' '#!/bin/bash' 'name="my notes.tmp"' 'ls old/$name' > list.sh
shellcheck list.sh
