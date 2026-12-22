printf '%s\n' '#!/bin/bash' 'echo "Loans today:"' 'wc -l < loans.csv' > report.sh
chmod +x report.sh
./report.sh
ls -l report.sh | cut -c1-10
