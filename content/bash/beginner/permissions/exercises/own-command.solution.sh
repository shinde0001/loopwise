mkdir tools
printf '%s\n' '#!/bin/bash' 'wc -l < members.txt' > tools/members
chmod +x tools/members
PATH="$PATH:$HOME/tools"
members
