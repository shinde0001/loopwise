#!/bin/bash
# Somebody left a program called date in a folder, and put that folder first in PATH.
mkdir -p bin
printf '#!/bin/bash\necho "not the real date: any command could be here"\n' > bin/date
chmod +x bin/date
PATH="$PWD/bin:$PATH"
date

# The script sets its own PATH first.
PATH=/usr/bin:/bin
echo "now date is: $(command -v date)"
