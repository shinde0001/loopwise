mkdir tools
printf '%s\n' '#!/bin/bash' 'wc -l < members.txt' > tools/members
# Make it possible to type only: members

members
