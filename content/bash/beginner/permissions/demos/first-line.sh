printf '%s\n' '#!/bin/cat' 'echo "This line is never run."' > odd.sh
chmod +x odd.sh
./odd.sh
