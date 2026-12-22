printf '%s\n' '#!/bin/bash' 'echo "The library is open."' > open.sh
ls -l open.sh | cut -c1-10
chmod +x open.sh
ls -l open.sh | cut -c1-10
./open.sh
