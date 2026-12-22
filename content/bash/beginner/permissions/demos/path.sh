echo "$PATH"
command -v ls
command -v cat
mkdir bin
printf '%s\n' '#!/bin/bash' 'echo "Hello, Bo"' > bin/hello
chmod +x bin/hello
PATH="$HOME/bin:$PATH"
command -v hello
hello
